"use client";

export default function Footer() {
    return (
        <footer className="bg-secondary pt-20 pb-10 border-t border-glass-border">
            <div className="container">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
                    <div className="col-span-1 md:col-span-1">
                        <h3 className="serif text-2xl font-bold mb-6 italic"><span className="text-primary">E</span>-TAILORING</h3>
                        <p className="text-text-muted text-sm leading-relaxed mb-6">
                            Redefining the art of bespoke tailoring for the digital age. Premium quality, expertly crafted, delivered to your doorstep.
                        </p>
                    </div>

                    <div>
                        <h4 className="font-bold text-sm uppercase tracking-widest mb-6">Quick Links</h4>
                        <ul className="space-y-4 text-sm text-text-muted">
                            <li><a href="#" className="hover:text-primary">Our Story</a></li>
                            <li><a href="#" className="hover:text-primary">Tailoring Process</a></li>
                            <li><a href="#" className="hover:text-primary">Pricing Plans</a></li>
                            <li><a href="#" className="hover:text-primary">Contact Us</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-bold text-sm uppercase tracking-widest mb-6">Services</h4>
                        <ul className="space-y-4 text-sm text-text-muted">
                            <li><a href="#" className="hover:text-primary">Bespoke Suits</a></li>
                            <li><a href="#" className="hover:text-primary">Custom Shirts</a></li>
                            <li><a href="#" className="hover:text-primary">Alterations</a></li>
                            <li><a href="#" className="hover:text-primary">Wedding Packages</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-bold text-sm uppercase tracking-widest mb-6">Newsletter</h4>
                        <p className="text-sm text-text-muted mb-4">Subscribe to receive updates on new styles and offers.</p>
                        <div className="flex bg-background p-1 border border-glass-border">
                            <input type="email" placeholder="Email Address" className="bg-transparent border-none text-sm p-3 flex-grow focus:outline-none" />
                            <button className="bg-primary text-background px-4 text-xs font-bold uppercase">Join</button>
                        </div>
                    </div>
                </div>

                <div className="pt-10 border-t border-glass-border flex flex-col md:flex-row justify-between items-center gap-6">
                    <p className="text-xs text-text-muted">© 2026 E-TAILORING. All rights reserved.</p>
                    <div className="flex gap-8 text-xs text-text-muted uppercase tracking-widest">
                        <a href="#" className="hover:text-primary">Privacy Policy</a>
                        <a href="#" className="hover:text-primary">Terms of Service</a>
                    </div>
                </div>
            </div>

            <style jsx>{`
        .grid { display: grid; }
        .grid-cols-1 { grid-template-columns: 1fr; }
        .gap-12 { gap: 3rem; }
        .gap-6 { gap: 1.5rem; }
        .gap-8 { gap: 2rem; }
        .mb-16 { margin-bottom: 4rem; }
        .mb-6 { margin-bottom: 1.5rem; }
        .mb-4 { margin-bottom: 1rem; }
        .pt-20 { padding-top: 5rem; }
        .pb-10 { padding-bottom: 2.5rem; }
        .pt-10 { padding-top: 2.5rem; }
        .flex { display: flex; }
        .flex-col { flex-direction: column; }
        .space-y-4 > * + * { margin-top: 1rem; }
        .flex-grow { flex-grow: 1; }
        @media (min-width: 768px) {
          .md\:grid-cols-4 { grid-template-columns: repeat(4, 1fr); }
          .md\:flex-row { flex-direction: row; }
        }
      `}</style>
        </footer>
    );
}
