// Copyright (c) 2026, MSuite and contributors
// For license information, please see license.txt

const LAUNCH_METHOD = "msuite_campaigns.broadcast.api.v1.broadcast.launch_broadcast";
const LAUNCHABLE_CHANNEL_STATUSES = ["Draft"];

frappe.ui.form.on("Broadcast", {
	refresh(frm) {
		add_launch_button(frm);
		set_template_variable_options(frm);
	},

	reference_doctype(frm) {
		frm.clear_table("template_variable_map");
		set_template_variable_options(frm);
	},
});

function set_template_variable_options(frm) {
	const ref_doctype = frm.doc.reference_doctype;
	if (!ref_doctype) {
		apply_template_variable_options(frm, []);
		return;
	}

	frappe.model.with_doctype(ref_doctype, () => {
		const fields = frappe
			.get_meta(ref_doctype)
			.fields.filter((df) => !frappe.model.no_value_type.includes(df.fieldtype))
			.map((df) => ({ value: df.fieldname, label: `${__(df.label || df.fieldname)} (${df.fieldname})` }));
		apply_template_variable_options(frm, [{ value: "name", label: __("ID (name)") }, ...fields]);
	});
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

	frappe.confirm(__("Launch this Broadcast now? Messages will be sent to the recipients."), () =>
		launch(frm)
	);
}

function launch(frm) {
	frappe.call({
		method: LAUNCH_METHOD,
		args: { name: frm.doc.name },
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
