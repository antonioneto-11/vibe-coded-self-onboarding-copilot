# Social Proofing Web Component

This directory contains the `dm-social-proofing` web component that displays social proofing badges for investment deals.

## Files

- `SocialProofing.wc.svelte` - Main web component wrapper that defines the custom element
- `SocialProofingComponent.svelte` - Core component that renders the social proofing badges

## Usage

The web component can be embedded in any HTML page:

```html
<dm-social-proofing 
    deal-id="your-deal-id"
    host="https://app.dealmaker.tech"
    brand-color="#007bff"
    background-color="light"
    engaged-investors-text="{0} eyeing this investment"
    recent-investors-text="{0} investors in {1} days"
    total-investors-text="{0} total investors"
    font-family="Arial, sans-serif"
    size="24dp">
</dm-social-proofing>
```

## Attributes

- `deal-id` (required) - The ID of the deal to show social proofing for
- `host` (optional) - The DealMaker API host, defaults to `https://app.dealmaker.tech`
- `brand-color` (optional) - Custom brand color for theming
- `background-color` (optional) - Background theme: `light` or `dark`, defaults to `light`
- `engaged-investors-text` (optional) - Custom text template for engaged investors badge
- `recent-investors-text` (optional) - Custom text template for recent investors badge  
- `total-investors-text` (optional) - Custom text template for total investors badge
- `font-family` (optional) - Custom font family for the component
- `size` (optional) - Badge size: `20dp`, `24dp`, `32dp`, or `40dp`, defaults to `24dp`

## Building

Build the web component using:

```bash
npx vite build --config vite.config.socialProofing.mts
```

This will generate the necessary files in `public/socialProofing/`.

## Testing

Run the component tests:

```bash
npm test -- spec/javascript/components/SocialProofing/SocialProofing.wc.test.ts
```

## Social Proofing Badges

The component displays up to three types of badges based on feature flags and thresholds:

1. **Engaged Investors Badge** - Shows number of investors currently viewing the deal
2. **Recent Investors Badge** - Shows number of recent investors within a date range  
3. **Total Investors Badge** - Shows total number of investors

Badges are only shown when:
- The corresponding feature flag is enabled
- The count meets or exceeds the configured threshold