# Legacy — Original Project (preserved)

This folder preserves the **original** Daily Travel Booking System exactly as it
was, for reference and history. **None of these files are used by the new
application** — they are kept so the project's origins remain visible.

```
legacy/
├── original-cli/        # The original Python + MySQL console scripts
│   ├── MAIN Source code.py          # The full CLI app
│   ├── acounts table.py             # Creates the accounts table
│   ├── customer_details TABLE.py    # Creates the bookings table
│   └── database travel_boooking.py  # Creates the database
└── project-report/      # Original submission documents
    ├── Daily Travel Mgmt 6032.docx
    └── COMPUTER POWER POINT PRESENTATION.pptx
```

## Original features (all carried over to the new app)

- Create and delete accounts
- Log in with a phone number and password
- Book a ride (location, destination, time, driver preference, urgency)
- Bill verification (fare = distance × 5)
- View the personal travel log

## Why it was rewritten

The original was a great learning project but had several issues that made it
unsuitable for production or public use — SQL injection, plain-text passwords,
hardcoded credentials, and no tests. The modern version in `backend/` and
`frontend/` fixes all of these while keeping every feature. See the root
[CHANGELOG.md](../CHANGELOG.md) for the full list of changes.
