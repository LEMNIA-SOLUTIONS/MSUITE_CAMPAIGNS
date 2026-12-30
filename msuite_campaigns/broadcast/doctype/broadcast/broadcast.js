// Copyright (c) 2026, MSuite and contributors
// For license information, please see license.txt

const LAUNCH_METHOD = "msuite_campaigns.broadcast.api.v1.broadcast.launch_broadcast";
const LAUNCHABLE_CHANNEL_STATUSES = ["Draft"];
const AVAILABLE_CHANNELS_METHOD = "msuite_campaigns.broadcast.api.v1.broadcast.get_available_channels";
const LIST_COLUMNS_METHOD = "msuite_campaigns.audience.api.v1.recipient_list.get_list_columns";
const CHANNEL_NAMES = ["WhatsApp", "Email", "SMS"];

frappe.ui.form.on("Broadcast", {
	refresh(frm) {
		add_launch_button(frm);
		set_template_variable_options(frm);
		set_channel_options(frm);
	},

	recipient_list: set_template_variable_options,
	recipient_source: set_template_variable_options,

	reference_doctype(frm) {
		// Rows filled from a field belonged to the old doctype; list columns and fixed text stay.
		const kept = (frm.doc.template_variable_map || []).filter((row) => (row.fill_type || "Field") !== "Field");
		frm.clear_table("template_variable_map");
		kept.forEach((row) => frm.add_child("template_variable_map", { variable: row.variable, fill_type: row.fill_type, field: row.field, value: row.value }));
		set_template_variable_options(frm);
	},
});

// Offer only the channels that the plan and the user's roles allow and that have
// an account that can send. A channel on an already saved row stays in the list so
// that row still shows its value.
// New rows start on the doctype's first option (WhatsApp), so they are moved
// to an allowed channel.
function set_channel_options(frm) {
	frappe.call({
		method: AVAILABLE_CHANNELS_METHOD,
		callback: (r) => {
			const available = (r.message && r.message.channels) || [];
			frm._allowed_channels = CHANNEL_NAMES.filter((name) => available.includes(name.toLowerCase()));
			const saved = (frm.doc.channels || []).filter((row) => !row.__islocal).map((row) => row.channel);
			const options = CHANNEL_NAMES.filter(
				(name) => frm._allowed_channels.includes(name) || saved.includes(name)
			);
			const grid = frm.fields_dict.channels.grid;
			grid.update_docfield_property("channel", "options", options.join("\n"));
			(frm.doc.channels || []).forEach((row) => fix_new_row_channel(frm, row));
			frm.refresh_field("channels");
			if (frm.is_new() && !frm._allowed_channels.length) {
				frm.set_intro(
					__("No channel can send yet. Check that your plan includes one, and connect its account."),
					"orange"
				);
			}
		},
	});
}

function fix_new_row_channel(frm, row) {
	const allowed = frm._allowed_channels;
	if (!row.__islocal || !allowed || !allowed.length || allowed.includes(row.channel)) return;
	row.channel = allowed[0];
}

frappe.ui.form.on("Broadcast Channel", {
	channels_add(frm, cdt, cdn) {
		fix_new_row_channel(frm, locals[cdt][cdn]);
		frm.refresh_field("channels");
	},
});

async function set_template_variable_options(frm) {
	const request = (frm._variable_options_request = (frm._variable_options_request || 0) + 1);
	const { reference_doctype, recipient_source, recipient_list } = frm.doc;
	const [fields, columns] = await Promise.all([
		record_field_options(reference_doctype),
		list_column_options(recipient_source === "Recipient List" && recipient_list),
	]);
	// Another choice was made while these were loading.
	if (request !== frm._variable_options_request) return;
	apply_template_variable_options(frm, [...columns, ...fields]);
}

async function record_field_options(doctype) {
	if (!doctype) return [];
	await frappe.model.with_doctype(doctype);
	const fields = frappe
		.get_meta(doctype)
		.fields.filter((df) => !frappe.model.no_value_type.includes(df.fieldtype))
		.map((df) => ({ value: df.fieldname, label: `${__(df.label || df.fieldname)} (${df.fieldname})` }));
	return [{ value: "name", label: __("ID (name)") }, ...fields];
}

// For rows with Fill With = List column.
async function list_column_options(recipient_list) {
	const columns = recipient_list ? await frappe.xcall(LIST_COLUMNS_METHOD, { recipient_list }) : [];
	return [
		{ value: "recipient_name", label: __("Name") },
		{ value: "first_name", label: __("First name") },
		...columns,
	].map((column) => ({ value: column.value, label: __("{0} (list column)", [column.label]) }));
}

function apply_template_variable_options(frm, options) {
	const grid = frm.fields_dict.template_variable_map.grid;
	grid.update_docfield_property("field", "options", [{ value: "", label: "" }, ...options]);
	frm.refresh_field("template_variable_map");
}

function add_launch_button(frm) {
	if (frm.is_new() || !has_launchable_channel(frm)) return;

	frm.add_custom_button(__("Launch Broadcast"), () => confirm_launch(frm)).addClass("btn-primary");
}

function has_launchable_channel(frm) {
	return (frm.doc.channels || []).some((row) => LAUNCHABLE_CHANNEL_STATUSES.includes(row.status));
}

function confirm_launch(frm) {
	if (frm.is_dirty()) {
		frappe.msgprint(__("Save the Broadcast before launching it."));
		return;
	}

	if (frm.doc.recipient_source === "Individual") {
		ask_individual_recipients(frm);
		return;
	}

	frappe.confirm(__("Launch this Broadcast now? Messages will be sent to the recipients."), () =>
		launch(frm)
	);
}

// Individual recipients are not stored on the Broadcast: the server takes
// them only at launch, so they are asked for here.
function ask_individual_recipients(frm) {
	const dialog = new frappe.ui.Dialog({
		title: __("Launch to these people"),
		size: "large",
		fields: [
			{
				fieldname: "recipients",
				fieldtype: "Table",
				label: __("Recipients"),
				cannot_add_rows: false,
				in_place_edit: true,
				data: [],
				fields: [
					{
						fieldname: "recipient_name",
						fieldtype: "Data",
						label: __("Name"),
						in_list_view: 1,
					},
					{
						fieldname: "address",
						fieldtype: "Data",
						label: __("Email or Phone"),
						in_list_view: 1,
						reqd: 1,
					},
				],
			},
		],
		primary_action_label: __("Launch Broadcast"),
		primary_action(values) {
			const rows = (values.recipients || [])
				.filter((row) => (row.address || "").trim())
				.map((row) => ({
					recipient_name: (row.recipient_name || "").trim(),
					address: row.address.trim(),
				}));
			if (!rows.length) {
				frappe.msgprint(__("Add at least one person to send to."));
				return;
			}
			dialog.hide();
			launch(frm, rows);
		},
	});
	dialog.show();
}

function launch(frm, individual_rows = []) {
	frappe.call({
		method: LAUNCH_METHOD,
		args: { name: frm.doc.name, individual_rows: JSON.stringify(individual_rows) },
		freeze: true,
		freeze_message: __("Launching..."),
		callback: () => frm.reload_doc().then(() => report_launch_result(frm)),
	});
}

function report_launch_result(frm) {
	if (frm.doc.launch_error) {
		frappe.msgprint({ title: __("Launch failed"), message: frm.doc.launch_error, indicator: "red" });
		return;
	}

	if (has_launchable_channel(frm)) {
		frappe.msgprint({
			title: __("Nothing launched"),
			message: __("No reachable recipients were found for one or more channels, so they stay in Draft."),
			indicator: "orange",
		});
		return;
	}

	frappe.show_alert({
		message: __("Broadcast launched to {0} recipients", [frm.doc.total_recipients || 0]),
		indicator: "green",
	});
}
