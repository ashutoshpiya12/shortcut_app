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
                shortcut: "alt+c",
                action: () => frappe.set_route("List", "Customer"),
                description: __("Customer"),
                ignore_inputs: true,
                page: null
            });

            frappe.ui.keys.add_shortcut({
                shortcut: "alt+s",
                action: () => frappe.set_route("List", "Supplier"),
                description: __("Supplier"),
                ignore_inputs: true,
                page: null
            });

            frappe.ui.keys.add_shortcut({
                shortcut: "alt+i",
                action: () => frappe.set_route("List", "Item"),
                description: __("Item"),
                ignore_inputs: true,
                page: null
            });

            frappe.ui.keys.add_shortcut({
                shortcut: "alt+w",
                action: () => frappe.set_route("List", "Warehouse"),
                description: __("Warehouse"),
                ignore_inputs: true,
                page: null
            });

            frappe.ui.keys.add_shortcut({
                shortcut: "alt+a",
                action: () => frappe.set_route("Tree", "Chart of Accounts"),
                description: __("Chart of Accounts"),
                ignore_inputs: true,
                page: null
            });

            // =========================
            // TRANSACTIONS
            // =========================

            frappe.ui.keys.add_shortcut({
                shortcut: "alt+v",
                action: () => frappe.set_route("List", "Sales Invoice"),
                description: __("Sales Invoice"),
                ignore_inputs: true,
                page: null
            });

            frappe.ui.keys.add_shortcut({
                shortcut: "alt+u",
                action: () => frappe.set_route("List", "Purchase Invoice"),
                description: __("Purchase Invoice"),
                ignore_inputs: true,
                page: null
            });

            frappe.ui.keys.add_shortcut({
                shortcut: "alt+p",
                action: () => frappe.set_route("List", "Payment Entry"),
                description: __("Payment Entry"),
                ignore_inputs: true,
                page: null
            });

            frappe.ui.keys.add_shortcut({
                shortcut: "alt+j",
                action: () => frappe.set_route("List", "Journal Entry"),
                description: __("Journal Entry"),
                ignore_inputs: true,
                page: null
            });

            frappe.ui.keys.add_shortcut({
                shortcut: "alt+d",
                action: () => frappe.set_route("List", "Delivery Note"),
                description: __("Delivery Note"),
                ignore_inputs: true,
                page: null
            });

            frappe.ui.keys.add_shortcut({
                shortcut: "alt+r",
                action: () => frappe.set_route("List", "Purchase Receipt"),
                description: __("Purchase Receipt"),
                ignore_inputs: true,
                page: null
            });

            // =========================
            // INVENTORY
            // =========================

            frappe.ui.keys.add_shortcut({
                shortcut: "alt+e",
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
            // FINANCIAL REPORTS
            // =========================


            frappe.ui.keys.add_shortcut({
                shortcut: "alt+l",
                action: () => frappe.set_route("query-report", "General Ledger"),
                description: __("General Ledger"),
                ignore_inputs: true,
                page: null
            });


            console.log("✅ Tally-style shortcuts registered successfully!");
        }

    }, 300);
});