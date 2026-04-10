##################################################
# S3 Static Website Hosting
#
# Serves the SvelteKit static build directly from S3.
# Cloudflare DNS CNAME provides HTTPS + custom domain.
#
# Traffic flow:
#   Internet → Cloudflare DNS (TLS) → S3 website endpoint (HTTP)
##################################################

resource "aws_s3_bucket" "website" {
  bucket = "${var.app_name}-prototypes-${var.environment}"
}

resource "aws_s3_bucket_website_configuration" "website" {
  bucket = aws_s3_bucket.website.id

  index_document {
    suffix = "index.html"
  }

  # SPA fallback — all routes resolve to index.html
  error_document {
    key = "index.html"
  }
}

resource "aws_s3_bucket_public_access_block" "website" {
  bucket = aws_s3_bucket.website.id

  block_public_acls       = false
  block_public_policy     = false
  ignore_public_acls      = false
  restrict_public_buckets = false
}

resource "aws_s3_bucket_policy" "website" {
  bucket = aws_s3_bucket.website.id

  # Allow public read access — this is a prototype, not production
  policy = jsonencode({
    Version = "2012-10-17"
    Statement = [
      {
        Sid       = "PublicReadGetObject"
        Effect    = "Allow"
        Principal = "*"
        Action    = "s3:GetObject"
        Resource  = "${aws_s3_bucket.website.arn}/*"
      }
    ]
  })

  depends_on = [aws_s3_bucket_public_access_block.website]
}
