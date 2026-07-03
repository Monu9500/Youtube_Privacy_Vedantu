# API Specification

## Current state

This project currently uses realistic mock data stored in the `lib/mockData.ts` file. There is no backend, authentication, or API integration.

## Future integration

The app can be extended with APIs for:

- Consent state retrieval and updates.
- Watch and search history retrieval.
- Personalized ads preferences.
- Data export request creation.
- Data deletion request submission.
- Privacy score calculations.
- Activity timeline events.

## Example endpoints

- `GET /api/privacy/profile`
- `PUT /api/privacy/consent`
- `POST /api/privacy/download`
- `POST /api/privacy/delete`
- `GET /api/privacy/activity`

## Response shape

A future API response would include typed objects for consent items, history records, analytics metrics, and user profile details.

## Notes

The current architecture keeps data and UI separate, so real APIs can be connected later without refactoring the presentation layer.
