
import {
  Zap,
  ShieldCheck,
  Rocket
} from 'lucide-react';

export default function AuthFooter() {
  return (
    <footer className="aw-login-footer">

      <div className="aw-footer-features">

        <div className="aw-footer-feature">
          <Zap size={19} />
          <span>Secure Access</span>
        </div>

        <span className="aw-footer-divider" />

        <div className="aw-footer-feature">
          <ShieldCheck size={19} />
          <span>Powerful Dashboard</span>
        </div>

        <span className="aw-footer-divider" />

        <div className="aw-footer-feature">
          <Rocket size={19} />
          <span>Better Productivity</span>
        </div>

      </div>

      <div className="aw-footer-copyright">

        <span>
          © 2026 AI Workspace Center.
          All rights reserved.
        </span>

        <span className="aw-footer-version">
          v1.0.0
        </span>

      </div>

    </footer>
  );
}
