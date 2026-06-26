import Container from '../components/Container';
import { profile } from '../data/profile';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border py-8">
      <Container className="flex flex-col items-center justify-between gap-4 sm:flex-row">
        <p className="text-sm text-muted">
          &copy; {year} {profile.name}. All rights reserved.
        </p>
        <p className="text-sm text-muted">
          Built with React, Vite &amp; Tailwind CSS
        </p>
      </Container>
    </footer>
  );
}
