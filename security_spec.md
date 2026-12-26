# BSUKBUILD Security Specification (Phase 0 TDD)

## 1. Data Invariants
1. **Default Deny**: All unspecified Firestore paths are denied by default.
2. **Admin Authorization**: Administrative privileges require `request.auth != null && request.auth.token.email_verified == true` AND either matching the verified bootstrap owner email (`bsukbuildofficial@gmail.com`) OR existing inside `/admins/{request.auth.uid}`.
3. **PII Isolation**: `/enquiries` and `/meetingRequests` contain customer emails, WhatsApp numbers, and business descriptions. Anonymous and non-admin authenticated users may NEVER `get`, `list`, `update`, or `delete` records in either collection.
4. **Submission Integrity**: Public creations in `/enquiries` must force `status == 'new'`, `consentAccepted == true`, exact server timestamp `createdAt == request.time`, `updatedAt == request.time`, and reject shadow/internal fields like `internalNotes`.
5. **Meeting Verification Integrity**: Public creations in `/meetingRequests` must force `status == 'pending_verification'`, reject `adminNote`, and validate `preferredDate` (`YYYY-MM-DD`) and server timestamps.
6. **Public Catalog Scoping**: `allow list` and `allow get` on `/portfolio`, `/services`, and `/testimonials` return records ONLY when `resource.data.published == true` (unless the caller is `isAdmin()`).
7. **Immutable Fields**: `createdAt` on `/enquiries`, `/meetingRequests`, `/testimonials`, and `/admins` cannot be altered during updates.
8. **Size & Type Hardening**: Every string, array, and document ID is strictly bounded with `.size()` checks and `isValidId()`.

## 2. Adversarial Test Matrix ("Dirty Dozen")
1. Unauthenticated `list` on `/enquiries` -> `PERMISSION_DENIED`
2. Non-admin signed-in user `get` on `/enquiries/{id}` -> `PERMISSION_DENIED`
3. Public enquiry creation with `status: "replied"` -> `PERMISSION_DENIED`
4. Public enquiry creation with ghost field `isAdmin: true` or `internalNotes: "spam"` -> `PERMISSION_DENIED`
5. Public enquiry creation with forged `createdAt` (not `request.time`) -> `PERMISSION_DENIED`
6. Public enquiry creation with `consentAccepted: false` -> `PERMISSION_DENIED`
7. Public meeting request with `status: "confirmed"` -> `PERMISSION_DENIED`
8. Unverified email spoof matching `bsukbuildofficial@gmail.com` (`email_verified: false`) -> `PERMISSION_DENIED`
9. Non-admin user creating `/admins/{uid}` self-promotion doc -> `PERMISSION_DENIED`
10. Public `list` on unpublished `/portfolio` items (`published: false`) -> `PERMISSION_DENIED`
11. Resource poisoning with 1MB `projectDescription` or invalid document ID -> `PERMISSION_DENIED`
12. Admin update changing immutable `createdAt` field on `/enquiries/{id}` -> `PERMISSION_DENIED`
