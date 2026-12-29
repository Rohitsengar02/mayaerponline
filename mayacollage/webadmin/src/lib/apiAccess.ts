export type Group = 'admin' | 'office' | 'staff' | 'library' | 'lab';

const groups: Record<string, Group> = {
  admin: 'admin', 'super admin': 'admin',
  office: 'office', accountant: 'office',
  staff: 'staff', faculty: 'staff',
  library: 'library', librarian: 'library',
  lab: 'lab', 'lab assistant': 'lab',
};

const read = ['GET', 'HEAD'];
const any = ['GET', 'HEAD', 'POST', 'PUT', 'PATCH', 'DELETE'];

// APIs each portal's screens use. `*` is one path segment and a trailing `/**` covers everything below.
// Anything not listed is limited to administrators, so a new route is private until it is added here.
const rules: Record<Exclude<Group, 'admin'>, [path: string, methods: string[]][]> = {
  office: [
    ['/api/admin/notices', any],
    ['/api/applications', [...read, 'POST']],
    ['/api/applications/*', [...read, 'PATCH']],
    ['/api/attendance/**', any],
    ['/api/branches', read],
    ['/api/courses', read],
    ['/api/exams', any],
    ['/api/faculty', read],
    ['/api/finance/payouts', [...read, 'POST']],
    ['/api/finance/stats', read],
    ['/api/finance/transactions', [...read, 'POST']],
    ['/api/holidays', any],
    ['/api/inquiries/**', any],
    ['/api/lab-issues', read],
    ['/api/labs/stats', read],
    ['/api/reports', read],
    ['/api/students', [...read, 'POST']],
    ['/api/students/batch-update', ['PUT']],
    ['/api/students/*', [...read, 'PUT', 'DELETE']],
    ['/api/subjects', read],
    ['/api/timetable/**', any],
    ['/api/transport/buses', read],
    ['/api/transport/bus/*', ['DELETE']],
    ['/api/users/**', any],
  ],
  staff: [
    ['/api/staff/**', any],
    ['/api/branches', read],
    ['/api/courses', read],
    ['/api/exams', read],
  ],
  library: [
    ['/api/library/books/**', any],
    ['/api/library/circulation', read],
    ['/api/library/issue', ['POST']],
    ['/api/library/members', read],
    ['/api/library/pay-fine/*', ['PUT']],
    ['/api/library/return/*', ['PUT', 'DELETE']],
    ['/api/library/stats', read],
    ['/api/library/students/search', read],
    ['/api/library/verify', ['POST']],
    ['/api/library-settings', any],
    ['/api/students', read],
  ],
  lab: [
    ['/api/lab-inventory/**', any],
    ['/api/lab-issues/**', any],
    ['/api/lab-mapping', any],
    ['/api/labs/**', any],
    ['/api/subject-lab-mapping', any],
    ['/api/branches', read],
    ['/api/courses', read],
    ['/api/students', read],
    ['/api/users/staff', read],
  ],
};

function matches(rule: string, path: string) {
  if (rule.endsWith('/**')) {
    const base = rule.slice(0, -3);
    return path === base || path.startsWith(`${base}/`);
  }
  const expected = rule.split('/');
  const actual = path.split('/');
  return expected.length === actual.length && expected.every((part, i) => part === '*' ? !!actual[i] : part === actual[i]);
}

export function apiAllowed(role: string, method: string, pathname: string) {
  const path = pathname.replace(/\/+$/, '');
  if (path === '/api/auth/me') return true;
  const name = role.toLowerCase().trim();
  const group = Object.hasOwn(groups, name) ? groups[name] : undefined;
  if (!group) return false;
  if (group === 'admin') return true;
  return rules[group].some(([rule, methods]) => methods.includes(method) && matches(rule, path));
}
