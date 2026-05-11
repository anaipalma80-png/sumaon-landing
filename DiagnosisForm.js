'use client';

export default function Footer() {
  const columns = {
    modules: { title: 'MODULES', links: ['SUMA Leaders OS', 'SUMA Sales OS', 'SUMA Prospecting OS', 'SUMA Team Management OS', 'SUMA HR OS', 'Pricing'] },
    help: { title: 'WHO WE HELP', links: ['Managers', 'Sales Teams', 'Growth Leaders', 'HR Teams', 'PYMEs', 'Enterprise'] },
    resources: { title: 'RESOURCES', links: ['THE PIVOT Program', 'Blog', 'Case Studies', 'Documentation', 'FAQs', 'Community'] },
    learn: { title: 'LEARN', links: ['Academy', 'Webinars', 'Community', 'Contact Support', 'Roadmap'] },
    company: { title: 'COMPANY', links: ['About', 'Team', 'Media Kit', 'Privacy Policy', 'Terms of Service', 'Careers'] },
  };

  return (
    <footer className="bg-neutral-950 text-white">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-12 mb-16 pb-16 border-b border-gray-800">
          {Object.entries(columns).map(([key, column]) => (
            <div key={key}>
              <h3 className="text-xs font-bold uppercase tracking-wide text-gray-400 mb-6">{column.title}</h3>
              <ul className="space-y-3">
                {column.links.map((link, idx) => (
                  <li key={idx}>
                    <a href="#" className="text-gray-300 text-sm hover:text-violet-400 transition">{link}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-600 to-magenta-600 flex items-center justify-center">
                <span className="text-white font-bold">S</span>
              </div>
              <span className="font-bold">SUMAON</span>
            </div>
            <p className="text-gray-500 text-sm">© 2026 Professional Moments™. Built by Ana I. Palma for teams that want to lead with clarity.</p>
          </div>

          <div className="flex gap-6">
            <a href="#" className="text-gray-400 hover:text-violet-400 transition">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" /></svg>
            </a>
            <a href="#" className="text-gray-400 hover:text-violet-400 transition">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2s9 5 20 5a9.5 9.5 0 00-9-5.5c4.75 2.25 7-7 7-7s.75-4.75 0-9z" /></svg>
            </a>
            <a href="#" className="text-gray-400 hover:text-violet-400 transition">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.477 2 2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.879V14.89h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.989C18.343 21.129 22 16.991 22 12c0-5.523-4.477-10-10-10z" /></svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
