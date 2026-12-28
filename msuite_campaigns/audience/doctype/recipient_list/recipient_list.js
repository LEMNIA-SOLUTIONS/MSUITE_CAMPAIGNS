// Copyright (c) 2026, MSuite and contributors
// For license information, please see license.txt

const API = "msuite_campaigns.audience.api.v1.recipient_list";
const DOCTYPE_IMPORT_SOURCE = "DocType Import";
const CSV_UPLOAD_SOURCE = "CSV Upload";
const IMPORT_BUTTON_LABEL = __("Import Contacts");
const UPLOAD_BUTTON_LABEL = __("Upload CSV");
const ALLOWED_FILE_TYPES = [".csv", ".xlsx", ".xls"];
const MAPPED_FIELDS = ["phone_field", "email_field", "name_field"];
const STANDARD_FIELDS = ["name", "owner"];
const FILTERS_EDITOR_CLASS = "recipient-list-filters";
// Frappe's filter grid uses fixed field/value widths sized for a popover; in a half-width form
// column they take all the room and the operator column collapses to nothing.
// The fields of a one-column section get half of its width, too narrow for a field group in this box.
const FILTERS_EDITOR_STYLE = `
	.${FILTERS_EDITOR_CLASS} {
		margin-bottom: var(--margin-md, 1rem);
	}
	.${FILTERS_EDITOR_CLASS} .filters-box {
		border: 1px solid var(--outline-gray-2, #e2e2e2);
		border-radius: var(--radius-lg, 8px);
		padding: var(--padding-sm, 0.75rem);
	}
	.${FILTERS_EDITOR_CLASS} .filter-area .filter-edit-area {
		grid-template-columns: auto minmax(0, 1fr) minmax(7rem, auto) minmax(0, 1fr) auto;
	}
	.${FILTERS_EDITOR_CLASS} .filter-area .empty-filters {
		padding-inline: 0;
	}
	.${FILTERS_EDITOR_CLASS} .filters-box :is(.form-section, .form-column) {
		padding: 0;
	}
	.${FILTERS_EDITOR_CLASS} .filters-box .form-column > form > .input-max-width {
		max-width: none;
		padding-right: 0;
	}
`;
const SKIPPED_FIELDTYPES = new Set([...frappe.model.no_value_type, "Attach", "Attach Image", "Password"]);

frappe.ui.form.on("Recipient List", {
	refresh(frm) {
		frm.activity_channels = frappe.xcall(`${API}.get_message_activity_channels`);
		set_mapped_field_options(frm);
		render_filters_editor(frm);
		render_message_activity(frm);
		render_import_buttons(frm);
	},

	source(frm) {
		render_filters_editor(frm);
		render_message_activity(frm);
		render_import_buttons(frm);
	},

	doctype_to_import(frm) {
		frm.set_value("import_filters", "");
		set_mapped_field_options(frm, { fill_blanks: true });
		render_filters_editor(frm);
		render_message_activity(frm);
		render_import_buttons(frm);
	},
});

function render_filters_editor(frm) {
	const $wrapper = frm.get_field("import_filters_editor").$wrapper;
	$wrapper.empty().addClass(FILTERS_EDITOR_CLASS);
	frappe.dom.set_style(FILTERS_EDITOR_STYLE, "recipient-list-filters-style");

	const doctype = frm.doc.doctype_to_import;
	if (frm.doc.source !== DOCTYPE_IMPORT_SOURCE || !doctype) return;

	const $box = make_editor_box(
		$wrapper,
		__("Filters"),
		__("Only matching {0} records are imported. Two values for one field match either of them; filters on different fields must all match. Leave empty to import all.", [
			__(doctype),
		])
	);
	frappe.model.with_doctype(doctype, () => {
		const filter_group = new frappe.ui.FilterGroup({
			parent: $box,
			doctype,
			on_change: () => {
				const filters = filter_group.get_filters();
				frm.set_value("import_filters", filters.length ? JSON.stringify(filters) : "");
			},
		});
		filter_group.add_filters_to_filter_group(saved_filters(frm.doc.import_filters, doctype));
	});
}

/** Add a labeled box with a help text to $wrapper, and return the empty box. */
function make_editor_box($wrapper, label, help) {
	const $box = $('<div class="filters-box"></div>');
	$wrapper.append(
		$('<label class="control-label"></label>').text(label),
		$box,
		$('<div class="help-box small text-extra-muted"></div>').text(help)
	);
	return $box;
}

/**
 * Draw the filter on what people did with a broadcast's message.
 * The other fields depend on the channel, so they are drawn again when it changes.
 */
async function render_message_activity(frm, { focus_channel = false } = {}) {
	const channels = await frm.activity_channels;
	const $wrapper = frm.get_field("message_activity_editor").$wrapper;
	$wrapper.empty().addClass(FILTERS_EDITOR_CLASS);
	if (frm.doc.source !== DOCTYPE_IMPORT_SOURCE || !frm.doc.doctype_to_import) return;

	const setting = saved_message_activity(frm);
	const names = channels.map((c) => c.channel);
	// a saved channel that cannot be used now stays visible, so it can be taken off
	if (setting.channel && !names.includes(setting.channel)) names.push(setting.channel);
	if (!names.length) return;

	let is_ready = false;
	const current = channels.find((c) => c.channel === setting.channel);
	const group = new frappe.ui.FieldGroup({
		body: make_editor_box(
			$wrapper,
			__("Message Activity"),
			__(
				"Uses the broadcasts you sent. With a Remove choice, people who never got a message stay in the list."
			)
		),
		fields: message_activity_fields(names, current, {
			get_template: () => group.get_value("template"),
			on_change: (fieldname) => is_ready && save_message_activity(frm, group, channels, fieldname),
		}),
	});
	group.make();
	await group.set_values({ show: current?.show[0].value, ...setting });
	is_ready = true;
	if (focus_channel) group.get_field("channel").set_focus();
}

/**
 * The saved filter as an object, {} when there is none or it cannot be read.
 * A list saved before several broadcasts could be picked has one in `broadcast`: it joins `broadcasts`.
 */
function saved_message_activity(frm) {
	let setting;
	try {
		setting = JSON.parse(frm.doc.message_activity || "{}") || {};
	} catch {
		return {};
	}
	const { broadcast, ...rest } = setting;
	const broadcasts = [...new Set([...(rest.broadcasts || []), ...(broadcast ? [broadcast] : [])])];
	return broadcasts.length ? { ...rest, broadcasts } : rest;
}

/** The fields of the filter: the channel, and the rest for the current channel. */
function message_activity_fields(names, current, { get_template, on_change }) {
	const channels = names.map((name) => ({ value: name, label: __(name) }));
	const fields = [
		{
			fieldname: "channel",
			label: __("Channel"),
			fieldtype: "Select",
			options: [{ value: "", label: __("Any") }, ...channels],
		},
	];
	if (current) {
		const broadcast_filters = () => {
			const template = get_template();
			const by_template = ["Broadcast Channel", current.template_field, "=", template];
			return {
				filters: template ? [...current.broadcast_filters, by_template] : current.broadcast_filters,
			};
		};
		// a deleted template or broadcast stays visible: the import names it, and it can be taken off
		const link = { fieldtype: "Link", only_select: 1, ignore_link_validation: 1 };
		const find_broadcasts = (txt) =>
			frappe.db.get_link_options("Broadcast", txt, broadcast_filters().filters);
		fields.push(
			{ fieldname: "show", label: __("Show"), fieldtype: "Select", options: current.show },
			{
				fieldname: "template",
				label: __("Template"),
				options: current.template_doctype,
				placeholder: __("Any template"),
				get_query: () => ({ filters: current.template_filters }),
				filter_description: __("Disabled templates are included."),
				...link,
			},
			{
				fieldname: "broadcasts",
				label: __("Broadcasts"),
				fieldtype: "MultiSelectPills",
				placeholder: __("Any broadcast"),
				description: __("A person counts when one of them matches."),
				get_data: find_broadcasts,
			},
			{ fieldname: "sent_from", label: __("Sent From"), fieldtype: "Date", placeholder: __("Any date") },
			{ fieldname: "sent_to", label: __("Sent To"), fieldtype: "Date", placeholder: __("Any date") }
		);
	}
	return fields.map((df) => ({ ...df, onchange: () => on_change(df.fieldname) }));
}

/** Write the filter to the form after the field `changed`. The choices and links belong to one channel. */
async function save_message_activity(frm, group, channels, changed) {
	let values = group.get_values(true);
	// the old single `broadcast` was read into `broadcasts` and is not written again
	delete values.broadcast;
	if (!values.broadcasts?.length) delete values.broadcasts;
	if (changed === "channel") {
		const show = channels.find((c) => c.channel === values.channel)?.show[0].value;
		values = { channel: values.channel, show, sent_from: values.sent_from, sent_to: values.sent_to };
	}
	await frm.set_value("message_activity", values.channel ? JSON.stringify(values) : "");
	if (changed === "channel") render_message_activity(frm, { focus_channel: true });
	// the broadcasts to choose from depend on the template
	if (changed === "template") group.set_value("broadcasts", []);
}

function saved_filters(raw, doctype) {
	let filters;
	try {
		filters = raw ? JSON.parse(raw) : [];
	} catch {
		return [];
	}
	if (Array.isArray(filters)) return filters;

	// Older lists stored filters as {fieldname: value} or {fieldname: [operator, value]}.
	return Object.entries(filters || {}).map(([fieldname, value]) =>
		Array.isArray(value) ? [doctype, fieldname, value[0], value[1]] : [doctype, fieldname, "=", value]
	);
}

function set_mapped_field_options(frm, { fill_blanks = false } = {}) {
	const doctype = frm.doc.doctype_to_import;
	if (!doctype) {
		apply_options(frm, [""]);
		return;
	}

	frappe.model.with_doctype(doctype, () => {
		const meta = frappe.get_meta(doctype);
		apply_options(frm, build_options(meta));
		if (fill_blanks) {
			clear_unknown_values(frm, meta);
			fill_best_guesses(frm, meta);
		}
	});
}

function build_options(meta) {
	return ["", ...selectable_fields(meta).map((df) => df.fieldname), ...STANDARD_FIELDS];
}

function selectable_fields(meta) {
	return meta.fields.filter((df) => !SKIPPED_FIELDTYPES.has(df.fieldtype) && !df.hidden);
}

function apply_options(frm, options) {
	for (const fieldname of MAPPED_FIELDS) {
		frm.set_df_property(fieldname, "options", options);
	}
}

function clear_unknown_values(frm, meta) {
	const known = new Set([...meta.fields.map((df) => df.fieldname), ...STANDARD_FIELDS]);
	for (const fieldname of MAPPED_FIELDS) {
		if (frm.doc[fieldname] && !known.has(frm.doc[fieldname])) {
			frm.set_value(fieldname, "");
		}
	}
}

function fill_best_guesses(frm, meta) {
	const guesses = {
		phone_field: guess_field(meta, (df) => df.fieldtype === "Phone" || df.options === "Phone", [
			"mobile_no",
			"phone",
			"mobile",
			"phone_no",
		]),
		email_field: guess_field(meta, (df) => df.options === "Email", ["email_id", "email", "email_address"]),
		name_field: guess_field(meta, () => false, [meta.title_field, "full_name", "lead_name", "first_name"]),
	};
	for (const [fieldname, guess] of Object.entries(guesses)) {
		if (guess && !frm.doc[fieldname]) {
			frm.set_value(fieldname, guess);
		}
	}
}

function guess_field(meta, matches_type, preferred_names) {
	const fields = selectable_fields(meta);
	const fieldnames = new Set(fields.map((df) => df.fieldname));
	const by_name = preferred_names.find((name) => name && fieldnames.has(name));
	if (by_name) return by_name;
	return fields.find(matches_type)?.fieldname;
}

function render_import_buttons(frm) {
	frm.remove_custom_button(IMPORT_BUTTON_LABEL);
	frm.remove_custom_button(UPLOAD_BUTTON_LABEL);

	if (frm.doc.source === DOCTYPE_IMPORT_SOURCE && frm.doc.doctype_to_import) {
		frm.add_custom_button(IMPORT_BUTTON_LABEL, () => import_from_doctype(frm)).addClass("btn-primary");
	}
	if (frm.doc.source === CSV_UPLOAD_SOURCE) {
		frm.add_custom_button(UPLOAD_BUTTON_LABEL, () => upload_file(frm)).addClass("btn-primary");
	}
}

function import_from_doctype(frm) {
	frappe.call({
		method: `${API}.preview_doctype_import`,
		args: { doc: frm.doc },
		freeze: true,
		freeze_message: __("Importing contacts from {0}...", [__(frm.doc.doctype_to_import)]),
		callback: (r) => {
			if (!r.message?.contacts?.length && !r.message?.skipped) {
				frappe.msgprint({
					title: __("Nothing to import"),
					message: __("No {0} records match the filters.", [__(frm.doc.doctype_to_import)]),
					indicator: "orange",
				});
				return;
			}
			append_contacts(frm, r.message);
		},
	});
}

function upload_file(frm) {
	new frappe.ui.FileUploader({
		restrictions: { allowed_file_types: ALLOWED_FILE_TYPES },
		allow_multiple: false,
		on_success: (file) => preview_and_map_columns(frm, file.file_url),
	});
}

function preview_and_map_columns(frm, file_url) {
	frappe.call({
		method: `${API}.preview_file`,
		args: { file_url },
		freeze: true,
		freeze_message: __("Reading file..."),
		callback: (r) => show_column_dialog(frm, file_url, r.message),
	});
}

function show_column_dialog(frm, file_url, preview) {
	const columns = ["", ...preview.columns];
	const dialog = new frappe.ui.Dialog({
		title: __("Map Columns ({0} rows)", [preview.total_rows]),
		fields: [
			column_select("phone_column", __("Phone Column"), columns, preview.phone_column),
			column_select("email_column", __("Email Column"), columns, preview.email_column),
			column_select("name_column", __("Name Column"), columns, preview.name_column),
		],
		primary_action_label: __("Import"),
		primary_action: (values) => {
			if (!values.phone_column && !values.email_column) {
				frappe.msgprint(__("Pick a phone or an email column."));
				return;
			}
			dialog.hide();
			import_file(frm, file_url, values, preview);
		},
	});
	dialog.show();
}

function column_select(fieldname, label, columns, value) {
	return { fieldname, label, fieldtype: "Select", options: columns, default: value };
}

function import_file(frm, file_url, values, preview) {
	const mapped = new Set([values.phone_column, values.email_column, values.name_column]);
	frappe.call({
		method: `${API}.preview_file_import`,
		args: {
			doc: frm.doc,
			file_url,
			phone_column: values.phone_column || "",
			email_column: values.email_column || "",
			name_column: values.name_column || "",
			data_columns: JSON.stringify(preview.columns.filter((c) => !mapped.has(c))),
		},
		freeze: true,
		freeze_message: __("Importing contacts..."),
		callback: (r) => append_contacts(frm, r.message),
	});
}

function append_contacts(frm, result) {
	const contacts = result?.contacts || [];
	for (const contact of contacts) {
		frm.add_child("contacts", contact);
	}
	frm.refresh_field("contacts");
	if (contacts.length) frm.dirty();
	report_import_result(contacts.length, result?.skipped || 0);
}

function report_import_result(added, skipped) {
	const counts = skipped
		? __("{0} contact(s) added, {1} skipped.", [added, skipped])
		: __("{0} contact(s) added.", [added]);
	frappe.show_alert({
		message: added ? `${counts} ${__("Save to keep them.")}` : counts,
		indicator: added ? "green" : "orange",
	});
}
