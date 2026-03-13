import Footer from '@/src/components/layouts/Footer';
import Navbar from '@/src/components/layouts/Navbar';

function Publiclayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <header>
        <Navbar />
      </header>
      <main>{children}</main>
      <footer>
        <Footer />
      </footer>
    </>
  );
}

export default Publiclayout;
