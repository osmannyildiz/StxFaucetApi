# STX Faucet API

This project lets you distribute testnet STX from one of your wallets to other addresses through API calls. Kinda like operating your own faucet.

## Usage

1. Clone the repository
2. Install the dependencies
3. Copy the `.env` file to `.env.local` and fill in the values
4. Run the server
5. Make a POST request to the `/stx-requests` endpoint

```sh
npm install
cp .env .env.local
npm run start

# Using httpie (replace 3099 with your PORT and put your recipient address)
http POST localhost:3099/api/stx-requests address="ST1YV1CR28DRY9ZZ6S836QVHFQ7RG38Q509PQ8V45"
```

**Note:** `SOURCE_KEYCHAIN_PATH` must be a valid path to a keychain JSON file. You can generate one using the Stacks CLI. Command: `stx make_keychain -t > my_keychain.json`

**Note:** If your source wallet doesn't have enough balance, it doesn't give any error. It even gives you a TXID. If the explorer says "No results found", it means the transaction failed.
