output "website_url" {
  description = "S3 website endpoint (HTTP)"
  value       = aws_s3_bucket_website_configuration.website.website_endpoint
}

output "website_url_https" {
  description = "Custom domain URL (HTTPS via Cloudflare DNS CNAME)"
  value       = "https://${var.app_subdomain}.${var.domain_name}"
}

output "s3_bucket_name" {
  description = "S3 bucket name for deployments"
  value       = aws_s3_bucket.website.id
}

output "cloudflare_cname_target" {
  description = "Set a CNAME record in Cloudflare DNS pointing your subdomain to this value"
  value       = aws_s3_bucket_website_configuration.website.website_endpoint
}
