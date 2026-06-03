window.addEventListener("load", function () {
    var interval = setInterval(function () {

        if (
            window.frappe &&
            frappe.ui &&
            frappe.ui.keys &&
            typeof frappe.ui.keys.add_shortcut === "function"
        ) {
            clearInterval(interval);

            // =========================
            // MASTERS
            // =========================

            frappe.ui.keys.add_shortcut({
                shortcut: "alt+1",
                action: () => frappe.set_route("List", "Customer"),
                description: __("Customer"),
                ignore_inputs: true,
                page: null
            });

            frappe.ui.keys.add_shortcut({
                shortcut: "alt+2",
                action: () => frappe.set_route("List", "Supplier"),
                description: __("Supplier"),
                ignore_inputs: true,
                page: null
            });

            frappe.ui.keys.add_shortcut({
                shortcut: "alt+3",
                action: () => frappe.set_route("List", "Item"),
                description: __("Item"),
                ignore_inputs: true,
                page: null
            });

            frappe.ui.keys.add_shortcut({
                shortcut: "alt+q",
                action: () => frappe.set_route("List", "Warehouse"),
                description: __("Warehouse"),
                ignore_inputs: true,
                page: null
            });

            frappe.ui.keys.add_shortcut({
                shortcut: "alt+w",
                action: () => frappe.set_route("Tree", "Chart of Accounts"),
                description: __("Chart of Accounts"),
                ignore_inputs: true,
                page: null
            });

            // =========================
            // TRANSACTIONS
            // =========================

            frappe.ui.keys.add_shortcut({
                shortcut: "alt+4",
                action: () => frappe.set_route("List", "Sales Invoice"),
                description: __("Sales Invoice"),
                ignore_inputs: true,
                page: null
            });

            frappe.ui.keys.add_shortcut({
                shortcut: "alt+5",
                action: () => frappe.set_route("List", "Purchase Invoice"),
                description: __("Purchase Invoice"),
                ignore_inputs: true,
                page: null
            });

            frappe.ui.keys.add_shortcut({
                shortcut: "alt+6",
                action: () => frappe.set_route("List", "Payment Entry"),
                description: __("Payment Entry"),
                ignore_inputs: true,
                page: null
            });

            frappe.ui.keys.add_shortcut({
                shortcut: "alt+7",
                action: () => frappe.set_route("List", "Journal Entry"),
                description: __("Journal Entry"),
                ignore_inputs: true,
                page: null
            });

            frappe.ui.keys.add_shortcut({
                shortcut: "alt+8",
                action: () => frappe.set_route("List", "Delivery Note"),
                description: __("Delivery Note"),
                ignore_inputs: true,
                page: null
            });

            frappe.ui.keys.add_shortcut({
                shortcut: "alt+9",
                action: () => frappe.set_route("List", "Purchase Receipt"),
                description: __("Purchase Receipt"),
                ignore_inputs: true,
                page: null
            });

            // =========================
            // INVENTORY
            // =========================

            frappe.ui.keys.add_shortcut({
                shortcut: "alt+0",
                action: () => frappe.set_route("List", "Stock Entry"),
                description: __("Stock Entry"),
                ignore_inputs: true,
                page: null
            });

            frappe.ui.keys.add_shortcut({
                shortcut: "alt+e",
                action: () => frappe.set_route("List", "Stock Reconciliation"),
                description: __("Stock Reconciliation"),
                ignore_inputs: true,
                page: null
            });

            // =========================
            // RECEIVABLES & PAYABLES
            // =========================

            frappe.ui.keys.add_shortcut({
                shortcut: "alt+a",
                action: () => frappe.set_route("query-report", "Accounts Receivable"),
                description: __("Accounts Receivable"),
                ignore_inputs: true,
                page: null
            });

            frappe.ui.keys.add_shortcut({
                shortcut: "alt+s",
                action: () => frappe.set_route("query-report", "Accounts Payable"),
                description: __("Accounts Payable"),
                ignore_inputs: true,
                page: null
            });

            // =========================
            // FINANCIAL REPORTS
            // =========================

            frappe.ui.keys.add_shortcut({
                shortcut: "alt+d",
                action: () => frappe.set_route("query-report", "Trial Balance"),
                description: __("Trial Balance"),
                ignore_inputs: true,
                page: null
            });

            frappe.ui.keys.add_shortcut({
                shortcut: "alt+f",
                action: () => frappe.set_route("query-report", "General Ledger"),
                description: __("General Ledger"),
                ignore_inputs: true,
                page: null
            });

            frappe.ui.keys.add_shortcut({
                shortcut: "alt+g",
                action: () => frappe.set_route("query-report", "Profit and Loss Statement"),
                description: __("Profit and Loss"),
                ignore_inputs: true,
                page: null
            });

            frappe.ui.keys.add_shortcut({
                shortcut: "alt+h",
                action: () => frappe.set_route("query-report", "Balance Sheet"),
                description: __("Balance Sheet"),
                ignore_inputs: true,
                page: null
            });

            frappe.ui.keys.add_shortcut({
                shortcut: "alt+j",
                action: () => frappe.set_route("query-report", "Cash Flow"),
                description: __("Cash Flow"),
                ignore_inputs: true,
                page: null
            });

            console.log("✅ Tally-style shortcuts registered successfully!");
        }

    }, 300);
});