window.addEventListener("load", function () {
    var interval = setInterval(function () {
        if (
            window.frappe &&
            frappe.ui &&
            frappe.ui.keys &&
            typeof frappe.ui.keys.add_shortcut === "function"
        ) {
            clearInterval(interval);

            // ─── MASTERS ───────────────────────────
            frappe.ui.keys.add_shortcut({
                shortcut: "alt+shift+c",
                action: function () { frappe.set_route("List", "Customer"); },
                description: __("Open Customer List"),
                ignore_inputs: true, page: null
            });
            frappe.ui.keys.add_shortcut({
                shortcut: "alt+shift+s",
                action: function () { frappe.set_route("List", "Supplier"); },
                description: __("Open Supplier List"),
                ignore_inputs: true, page: null
            });
            frappe.ui.keys.add_shortcut({
                shortcut: "alt+shift+i",
                action: function () { frappe.set_route("List", "Item"); },
                description: __("Open Item List"),
                ignore_inputs: true, page: null
            });
            frappe.ui.keys.add_shortcut({
                shortcut: "alt+shift+w",
                action: function () { frappe.set_route("List", "Warehouse"); },
                description: __("Open Warehouse List"),
                ignore_inputs: true, page: null
            });
            frappe.ui.keys.add_shortcut({
                shortcut: "alt+shift+o",
                action: function () { frappe.set_route("Tree", "Chart of Accounts"); },
                description: __("Open Chart of Accounts"),
                ignore_inputs: true, page: null
            });

            // ─── TRANSACTIONS ──────────────────────
            frappe.ui.keys.add_shortcut({
                shortcut: "alt+shift+v",
                action: function () { frappe.set_route("List", "Sales Invoice"); },
                description: __("Open Sales Invoice List"),
                ignore_inputs: true, page: null
            });
            frappe.ui.keys.add_shortcut({
                shortcut: "alt+shift+p",
                action: function () { frappe.set_route("List", "Purchase Invoice"); },
                description: __("Open Purchase Invoice List"),
                ignore_inputs: true, page: null
            });
            frappe.ui.keys.add_shortcut({
                shortcut: "alt+shift+y",
                action: function () { frappe.set_route("List", "Payment Entry"); },
                description: __("Open Payment Entry List"),
                ignore_inputs: true, page: null
            });
            frappe.ui.keys.add_shortcut({
                shortcut: "alt+shift+j",
                action: function () { frappe.set_route("List", "Journal Entry"); },
                description: __("Open Journal Entry List"),
                ignore_inputs: true, page: null
            });
            frappe.ui.keys.add_shortcut({
                shortcut: "alt+F8",
                action: function () { frappe.set_route("List", "Delivery Note"); },
                description: __("Open Delivery Note List"),
                ignore_inputs: true, page: null
            });
            frappe.ui.keys.add_shortcut({
                shortcut: "alt+shift+r",
                action: function () { frappe.set_route("List", "Purchase Receipt"); },
                description: __("Open Purchase Receipt List"),
                ignore_inputs: true, page: null
            });

            // ─── INVENTORY ─────────────────────────
            frappe.ui.keys.add_shortcut({
                shortcut: "alt+shift+e",
                action: function () { frappe.set_route("List", "Stock Entry"); },
                description: __("Open Stock Entry List"),
                ignore_inputs: true, page: null
            });
            frappe.ui.keys.add_shortcut({
                shortcut: "alt+shift+k",
                action: function () { frappe.set_route("List", "Stock Reconciliation"); },
                description: __("Open Stock Reconciliation List"),
                ignore_inputs: true, page: null
            });

            // ─── RECEIVABLES AND PAYABLES ──────────
            frappe.ui.keys.add_shortcut({
                shortcut: "alt+shift+1",
                action: function () { frappe.set_route("query-report", "Accounts Receivable"); },
                description: __("Open Accounts Receivable"),
                ignore_inputs: true, page: null
            });
            frappe.ui.keys.add_shortcut({
                shortcut: "alt+shift+2",
                action: function () { frappe.set_route("query-report", "Accounts Payable"); },
                description: __("Open Accounts Payable"),
                ignore_inputs: true, page: null
            });
            frappe.ui.keys.add_shortcut({
                shortcut: "alt+shift+3",
                action: function () { frappe.set_route("query-report", "Accounts Receivable Summary"); },
                description: __("Open AR Summary"),
                ignore_inputs: true, page: null
            });
            frappe.ui.keys.add_shortcut({
                shortcut: "alt+shift+4",
                action: function () { frappe.set_route("query-report", "Accounts Payable Summary"); },
                description: __("Open AP Summary"),
                ignore_inputs: true, page: null
            });

            // ─── FINANCIAL REPORTS ─────────────────
            frappe.ui.keys.add_shortcut({
                shortcut: "alt+shift+5",
                action: function () { frappe.set_route("query-report", "Trial Balance"); },
                description: __("Open Trial Balance"),
                ignore_inputs: true, page: null
            });
            frappe.ui.keys.add_shortcut({
                shortcut: "alt+shift+6",
                action: function () { frappe.set_route("query-report", "General Ledger"); },
                description: __("Open General Ledger"),
                ignore_inputs: true, page: null
            });
            frappe.ui.keys.add_shortcut({
                shortcut: "alt+shift+7",
                action: function () { frappe.set_route("query-report", "Profit and Loss Statement"); },
                description: __("Open Profit and Loss"),
                ignore_inputs: true, page: null
            });
            frappe.ui.keys.add_shortcut({
                shortcut: "alt+shift+8",
                action: function () { frappe.set_route("query-report", "Balance Sheet"); },
                description: __("Open Balance Sheet"),
                ignore_inputs: true, page: null
            });
            frappe.ui.keys.add_shortcut({
                shortcut: "alt+shift+9",
                action: function () { frappe.set_route("query-report", "Cash Flow"); },
                description: __("Open Cash Flow"),
                ignore_inputs: true, page: null
            });

            console.log("✅ All shortcuts registered!");
        }
    }, 300);
});