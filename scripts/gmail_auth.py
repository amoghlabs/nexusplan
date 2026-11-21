"""Gmail OAuth 2.0 Consent Flow Script.

Obtains user token with gmail.compose scope and writes token.json.
Reference: docs/SPEC.md §6, §10
"""

import json
import os
import sys

SCOPES = ["https://www.googleapis.com/auth/gmail.compose"]


def main():
    credentials_file = "credentials.json"
    token_file = "token.json"

    print("=" * 60)
    print("NexusPlan Gmail OAuth Authorization")
    print("=" * 60)

    if not os.path.exists(credentials_file):
        print(f"Error: '{credentials_file}' not found.")
        print("\nTo set up live Gmail authorization:")
        print("1. Go to Google Cloud Console: https://console.cloud.google.com")
        print("2. Navigate to APIs & Services → Credentials.")
        print("3. Click 'Create Credentials' → 'OAuth client ID'.")
        print("4. Select Application type: 'Desktop app' and click Create.")
        print("5. Download JSON and save as 'credentials.json' in this folder.")
        print(f"6. Re-run: python scripts/gmail_auth.py")
        sys.exit(0)

    try:
        from google_auth_oauthlib.flow import InstalledAppFlow
        flow = InstalledAppFlow.from_client_secrets_file(credentials_file, SCOPES)
        creds = flow.run_local_server(port=0)

        with open(token_file, "w", encoding="utf-8") as token:
            token.write(creds.to_json())

        print(f"\n✓ Authorization successful! Token saved to '{token_file}'.")
    except ImportError:
        print("\nMissing dependency: google-auth-oauthlib")
        print("Install with: pip install google-auth-oauthlib")
    except Exception as e:
        print(f"\nAuthorization failed: {e}")


if __name__ == "__main__":
    main()
