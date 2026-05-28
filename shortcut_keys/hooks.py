app_name = "shortcut_keys"
app_title = "Shortcut Keys App"
app_publisher = "Ashutosh"
app_description = "Its a shortcur keys app."
app_email = "Ashutosh@sajeelo.com"
app_license = "mit"

# Apps
# ------------------

# required_apps = []

# Each item in the list will be shown as an app in the apps page
# add_to_apps_screen = [
# 	{
# 		"name": "shortcut_keys",
# 		"logo": "/assets/shortcut_keys/logo.png",
# 		"title": "Shortcut Keys App",
# 		"route": "/shortcut_keys",
# 		"has_permission": "shortcut_keys.api.permission.has_app_permission"
# 	}
# ]

# Includes in <head>
# ------------------

# include js, css files in header of desk.html
# app_include_css = "/assets/shortcut_keys/css/shortcut_keys.css"
# app_include_js = "/assets/shortcut_keys/js/shortcut_keys.js"

# include js, css files in header of web template
# web_include_css = "/assets/shortcut_keys/css/shortcut_keys.css"
# web_include_js = "/assets/shortcut_keys/js/shortcut_keys.js"

# include custom scss in every website theme (without file extension ".scss")
# website_theme_scss = "shortcut_keys/public/scss/website"

# include js, css files in header of web form
# webform_include_js = {"doctype": "public/js/doctype.js"}
# webform_include_css = {"doctype": "public/css/doctype.css"}

# include js in page
# page_js = {"page" : "public/js/file.js"}

# include js in doctype views
# doctype_js = {"doctype" : "public/js/doctype.js"}
# doctype_list_js = {"doctype" : "public/js/doctype_list.js"}
# doctype_tree_js = {"doctype" : "public/js/doctype_tree.js"}
# doctype_calendar_js = {"doctype" : "public/js/doctype_calendar.js"}

# Svg Icons
# ------------------
# include app icons in desk
# app_include_icons = "shortcut_keys/public/icons.svg"

# Home Pages
# ----------

# application home page (will override Website Settings)
# home_page = "login"

# website user home page (by Role)
# role_home_page = {
# 	"Role": "home_page"
# }

# Generators
# ----------

# automatically create page for each record of this doctype
# website_generators = ["Web Page"]

# Jinja
# ----------

# add methods and filters to jinja environment
# jinja = {
# 	"methods": "shortcut_keys.utils.jinja_methods",
# 	"filters": "shortcut_keys.utils.jinja_filters"
# }

# Installation
# ------------

# before_install = "shortcut_keys.install.before_install"
# after_install = "shortcut_keys.install.after_install"

# Uninstallation
# ------------

# before_uninstall = "shortcut_keys.uninstall.before_uninstall"
# after_uninstall = "shortcut_keys.uninstall.after_uninstall"

# Integration Setup
# ------------------
# To set up dependencies/integrations with other apps
# Name of the app being installed is passed as an argument

# before_app_install = "shortcut_keys.utils.before_app_install"
# after_app_install = "shortcut_keys.utils.after_app_install"

# Integration Cleanup
# -------------------
# To clean up dependencies/integrations with other apps
# Name of the app being uninstalled is passed as an argument

# before_app_uninstall = "shortcut_keys.utils.before_app_uninstall"
# after_app_uninstall = "shortcut_keys.utils.after_app_uninstall"

# Desk Notifications
# ------------------
# See frappe.core.notifications.get_notification_config

# notification_config = "shortcut_keys.notifications.get_notification_config"

# Permissions
# -----------
# Permissions evaluated in scripted ways

# permission_query_conditions = {
# 	"Event": "frappe.desk.doctype.event.event.get_permission_query_conditions",
# }
#
# has_permission = {
# 	"Event": "frappe.desk.doctype.event.event.has_permission",
# }

# DocType Class
# ---------------
# Override standard doctype classes

# override_doctype_class = {
# 	"ToDo": "custom_app.overrides.CustomToDo"
# }

# Document Events
# ---------------
# Hook on document methods and events

# doc_events = {
# 	"*": {
# 		"on_update": "method",
# 		"on_cancel": "method",
# 		"on_trash": "method"
# 	}
# }

# Scheduled Tasks
# ---------------

# scheduler_events = {
# 	"all": [
# 		"shortcut_keys.tasks.all"
# 	],
# 	"daily": [
# 		"shortcut_keys.tasks.daily"
# 	],
# 	"hourly": [
# 		"shortcut_keys.tasks.hourly"
# 	],
# 	"weekly": [
# 		"shortcut_keys.tasks.weekly"
# 	],
# 	"monthly": [
# 		"shortcut_keys.tasks.monthly"
# 	],
# }

# Testing
# -------

# before_tests = "shortcut_keys.install.before_tests"

# Overriding Methods
# ------------------------------
#
# override_whitelisted_methods = {
# 	"frappe.desk.doctype.event.event.get_events": "shortcut_keys.event.get_events"
# }
#
# each overriding function accepts a `data` argument;
# generated from the base implementation of the doctype dashboard,
# along with any modifications made in other Frappe apps
# override_doctype_dashboards = {
# 	"Task": "shortcut_keys.task.get_dashboard_data"
# }

# exempt linked doctypes from being automatically cancelled
#
# auto_cancel_exempted_doctypes = ["Auto Repeat"]

# Ignore links to specified DocTypes when deleting documents
# -----------------------------------------------------------

# ignore_links_on_delete = ["Communication", "ToDo"]

# Request Events
# ----------------
# before_request = ["shortcut_keys.utils.before_request"]
# after_request = ["shortcut_keys.utils.after_request"]

# Job Events
# ----------
# before_job = ["shortcut_keys.utils.before_job"]
# after_job = ["shortcut_keys.utils.after_job"]

# User Data Protection
# --------------------

# user_data_fields = [
# 	{
# 		"doctype": "{doctype_1}",
# 		"filter_by": "{filter_by}",
# 		"redact_fields": ["{field_1}", "{field_2}"],
# 		"partial": 1,
# 	},
# 	{
# 		"doctype": "{doctype_2}",
# 		"filter_by": "{filter_by}",
# 		"partial": 1,
# 	},
# 	{
# 		"doctype": "{doctype_3}",
# 		"strict": False,
# 	},
# 	{
# 		"doctype": "{doctype_4}"
# 	}
# ]

# Authentication and authorization
# --------------------------------

# auth_hooks = [
# 	"shortcut_keys.auth.validate"
# ]

# Automatically update python controller files with type annotations for this app.
# export_python_type_annotations = True

# default_log_clearing_doctypes = {
# 	"Logging DocType Name": 30  # days to retain logs
# }

# Translation
# ------------
# List of apps whose translatable strings should be excluded from this app's translations.
# ignore_translatable_strings_from = []

