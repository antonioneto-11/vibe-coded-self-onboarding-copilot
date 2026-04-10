variable "app_name" {
  type    = string
  default = "onboarding"
}

variable "environment" {
  type    = string
  default = "dev"
}

variable "name_prefix" {
  type    = string
  default = "onboarding_dev"
}

variable "domain_name" {
  type        = string
  description = "Base domain for the app URL"
  default     = "dealmaker-labs.com"
}

variable "app_subdomain" {
  type        = string
  description = "Subdomain for the app URL (e.g., 'onboarding' → onboarding.dealmaker-labs.com)"
  default     = "onboarding"
}

# Cost tracking
variable "budget_monthly_limit" {
  type        = string
  description = "Monthly budget limit in USD"
  default     = "10"
}

variable "budget_alert_emails" {
  type        = list(string)
  description = "Email addresses for budget/cost alerts"
}

# GitHub repo for OIDC trust
variable "github_repo" {
  type        = string
  description = "GitHub repo in org/repo format for Actions OIDC"
  default     = "DealMakerTech/vibe-coded-self-onboarding"
}
