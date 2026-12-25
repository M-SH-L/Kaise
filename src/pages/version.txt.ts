/** Says which commit is live, so the check after a merge knows when to look. */
export const GET = () => new Response(process.env['CF_PAGES_COMMIT_SHA'] ?? 'local');
