import Header from './components/Header';
import Footer from './components/Footer';

function App() {
    return (
        // PENTING: Terapkan class warna dasar ke div pembungkus utama
        <div className="min-h-screen flex flex-col bg-schon-light text-schon-dark font-sans">
            <Header />

            {/* Main Content Area - Sementara */}
            <main className="flex-grow p-10">
                <h1 className="text-4xl font-serif font-bold text-center">
                    Membuat Komponen Inti...
                </h1>
            </main>

            <Footer />
        </div>
    );
}
export default App;