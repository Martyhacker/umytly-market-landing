import Link from "next/link";
import {
  ShoppingBasket,
  Truck,
  ShieldCheck,
  Smartphone,
  Menu,
  Search,
  User,
  Home,
  LayoutGrid,
  ShoppingBag,
  ArrowRight,
  Star,
  CheckCircle2,
  Apple,
  Milk,
  Smartphone as PhoneIcon,
  SprayCan as CleaningIcon,
  Tag
} from "lucide-react";

export default function LandingPage() {
  return (
    <div className="min-h-screen flex flex-col font-sans">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
        <div className="container mx-auto px-4 md:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-brand-900 rounded-lg flex items-center justify-center text-white font-bold">U</div>
            <span className="text-xl font-bold text-brand-900 tracking-tight">Umytly Market</span>
          </div>

          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-600">
            <Link href="#features" className="hover:text-brand-900 transition-colors">Aýratynlyklar</Link>
            <Link href="#categories" className="hover:text-brand-900 transition-colors">Kategoriýalar</Link>
            <Link href="#download" className="hover:text-brand-900 transition-colors">Ýükle</Link>
          </div>

          <Link
            href="https://play.google.com/store/apps/details?id=tm.com.hs.umytlymarket"
            className="hidden md:flex items-center gap-2 bg-accent-500 hover:bg-accent-600 text-white px-5 py-2 rounded-full font-medium transition-all shadow-lg shadow-accent-500/20"
          >
            <Smartphone className="w-4 h-4" />
            <span>App Ýükle</span>
          </Link>

          <button className="md:hidden p-2 text-gray-600">
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </nav>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-brand-900 pt-16 pb-20 lg:pt-32 lg:pb-28">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=2574&auto=format&fit=crop')] bg-cover bg-center opacity-10 mix-blend-overlay"></div>
          <div className="absolute inset-0 bg-gradient-to-b from-brand-900 via-brand-900/95 to-brand-800"></div>

          <div className="container relative z-10 mx-auto px-4 md:px-6">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
              <div className="max-w-2xl text-center lg:text-left">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent-500/10 text-accent-400 text-sm font-medium mb-6 ring-1 ring-accent-500/20">
                  <Star className="w-3.5 h-3.5 fill-current" />
                  <span>Online Söwda Nokady</span>
                </div>

                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
                  Siz islendik harytlary <span className="text-accent-500">amatly bahadan</span> sargyt edip bilersiňiz!
                </h1>

                <p className="text-lg text-gray-300 mb-8 leading-relaxed max-w-lg mx-auto lg:mx-0">
                  Umytly Market bilen öýüňize gerekli gök önümler, azyk harytlary we başga-da köp zatlar bir ýerde jemlenen.
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                  <Link
                    href="https://play.google.com/store/apps/details?id=tm.com.hs.umytlymarket"
                    className="w-full sm:w-auto flex items-center justify-center gap-3 bg-accent-500 hover:bg-accent-600 text-white px-8 py-3.5 rounded-xl font-bold transition-all shadow-xl shadow-accent-500/25 transform hover:-translate-y-0.5"
                  >
                    <Smartphone className="w-5 h-5" />
                    <span>Google Play-den Ýükle</span>
                  </Link>
                  <Link
                    href="#categories"
                    className="w-full sm:w-auto flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white px-8 py-3.5 rounded-xl font-medium transition-all backdrop-blur-sm"
                  >
                    <span>Kategoriýalar</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>

                <div className="mt-10 flex items-center justify-center lg:justify-start gap-6 text-gray-400 text-sm">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-teal-500" />
                    <span>Tiz eltip bermek</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-teal-500" />
                    <span>Ynamly töleg</span>
                  </div>
                </div>
              </div>

              {/* Phone Mockup */}
              <div className="relative mx-auto lg:ml-auto w-[280px] sm:w-[320px] md:w-[360px]">
                <div className="relative z-10 bg-gray-900 rounded-[3rem] border-8 border-gray-900 shadow-2xl overflow-hidden aspect-[9/19.5]">
                  {/* Status Bar */}
                  <div className="absolute top-0 inset-x-0 h-6 bg-black z-20 flex justify-between px-6 items-center text-[10px] text-white font-medium">
                    <span>9:41</span>
                    <div className="flex gap-1">
                      <div className="w-3 h-3 bg-white rounded-full opacity-20"></div>
                      <div className="w-3 h-3 bg-white rounded-full opacity-20"></div>
                    </div>
                  </div>

                  {/* App Content Simulation */}
                  <div className="h-full bg-gray-50 flex flex-col pt-8 pb-4 overflow-hidden">
                    {/* App Header */}
                    <div className="px-5 mb-4">
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex flex-col">
                          <span className="text-xs text-gray-500">Salam, Ulanyjy 👋</span>
                          <span className="text-lg font-bold text-brand-900">Umytly Market</span>
                        </div>
                        <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center text-gray-600">
                          <User className="w-5 h-5" />
                        </div>
                      </div>

                      <div className="relative">
                        <input type="text" placeholder="Haryt gozleg..." className="w-full bg-white border-none text-sm px-4 py-3 pl-10 rounded-xl shadow-sm outline-none" disabled />
                        <Search className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                      </div>
                    </div>

                    {/* Banner */}
                    <div className="px-5 mb-6">
                      <div className="w-full aspect-[2/1] bg-gradient-to-r from-accent-500 to-accent-600 rounded-2xl p-5 flex flex-col justify-center text-white relative overflow-hidden shadow-lg shadow-accent-500/20">
                        <div className="absolute right-0 bottom-0 w-24 h-24 bg-white/10 rounded-full translate-x-1/3 translate-y-1/3 blur-xl"></div>
                        <span className="text-xs font-medium opacity-90 mb-1">Täze gelenler</span>
                        <h3 className="text-xl font-bold leading-tight mb-3">Ter gök önümler <br />50% arzanladyş</h3>
                        <button className="w-fit bg-white text-accent-600 text-[10px] font-bold px-3 py-1.5 rounded-lg shadow-sm">Satin al</button>
                      </div>
                    </div>

                    {/* Categories Grid */}
                    <div className="flex-1 px-5 overflow-hidden">
                      <div className="flex justify-between items-center mb-3">
                        <span className="text-sm font-bold text-gray-800">Kategoriýalar</span>
                        <span className="text-xs text-brand-900 font-medium">Hemmesi</span>
                      </div>
                      <div className="grid grid-cols-4 gap-3">
                        {[
                          { icon: Apple, color: "bg-green-100 text-green-600", label: "Miweler" },
                          { icon: Milk, color: "bg-blue-100 text-blue-600", label: "Süýt" },
                          { icon: PhoneIcon, color: "bg-purple-100 text-purple-600", label: "Tehnika" },
                          { icon: CleaningIcon, color: "bg-orange-100 text-orange-600", label: "Arassalyk" },
                        ].map((item, i) => (
                          <div key={i} className="flex flex-col items-center gap-1.5">
                            <div className={`w-14 h-14 ${item.color} rounded-2xl flex items-center justify-center shadow-sm mb-1`}>
                              <item.icon className="w-6 h-6" />
                            </div>
                            <span className="text-[10px] text-gray-600 font-medium">{item.label}</span>
                          </div>
                        ))}
                      </div>

                      {/* Products List Placeholder */}
                      <div className="mt-6 flex flex-col gap-3">
                        <span className="text-sm font-bold text-gray-800">Meşhur</span>
                        <div className="flex gap-3 overflow-hidden">
                          <div className="w-32 bg-white p-3 rounded-xl shadow-sm flex flex-col gap-2">
                            <div className="w-full aspect-square bg-gray-100 rounded-lg"></div>
                            <div className="h-3 w-3/4 bg-gray-100 rounded"></div>
                            <div className="h-3 w-1/2 bg-gray-100 rounded"></div>
                          </div>
                          <div className="w-32 bg-white p-3 rounded-xl shadow-sm flex flex-col gap-2">
                            <div className="w-full aspect-square bg-gray-100 rounded-lg"></div>
                            <div className="h-3 w-3/4 bg-gray-100 rounded"></div>
                            <div className="h-3 w-1/2 bg-gray-100 rounded"></div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Bottom Nav */}
                    <div className="bg-white border-t border-gray-100 px-6 py-3 flex justify-between items-center mt-auto">
                      <Home className="w-5 h-5 text-accent-500" />
                      <LayoutGrid className="w-5 h-5 text-gray-300" />
                      <ShoppingBag className="w-5 h-5 text-gray-300" />
                      <User className="w-5 h-5 text-gray-300" />
                    </div>
                  </div>
                </div>

                {/* Decorative Elements around phone */}
                <div className="absolute top-1/2 -right-12 -z-10 w-64 h-64 bg-accent-500/20 rounded-full blur-3xl"></div>
                <div className="absolute bottom-0 -left-12 -z-10 w-64 h-64 bg-teal-500/20 rounded-full blur-3xl"></div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="py-24 bg-gray-50">
          <div className="container mx-auto px-4 md:px-6">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <span className="text-accent-500 font-bold tracking-wider text-sm uppercase mb-2 block">Biz barada</span>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Näme üçin Umytly Market?</h2>
              <p className="text-gray-600 text-lg">Online söwdanyň iň amatly we ynamly usuly.</p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  icon: Tag,
                  title: "Amatly Bahalar",
                  desc: "Bazaryň iň amatly bahalary bilen harytlary satyn alyň.",
                  color: "bg-blue-50 text-blue-600"
                },
                {
                  icon: Truck,
                  title: "Tiz Eltip Bermek",
                  desc: "Sargydyňyz gysga wagtyň içinde gapyňyza eltilýär.",
                  color: "bg-orange-50 text-orange-600"
                },
                {
                  icon: ShieldCheck,
                  title: "Ynamly Söwda",
                  desc: "100% kepillendirilen we howpsuz töleg ulgamy.",
                  color: "bg-teal-50 text-teal-600"
                }
              ].map((feature, i) => (
                <div key={i} className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow border border-gray-100">
                  <div className={`w-14 h-14 ${feature.color} rounded-2xl flex items-center justify-center mb-6`}>
                    <feature.icon className="w-7 h-7" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{feature.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Categories Preview */}
        <section id="categories" className="py-24 bg-white">
          <div className="container mx-auto px-4 md:px-6">
            <div className="flex justify-between items-end mb-12">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">Kategoriýalar</h2>
                <p className="text-gray-600">Gerekli önümleriňizi aňsatlyk bilen tapyň</p>
              </div>
              <Link href="https://play.google.com/store/apps/details?id=tm.com.hs.umytlymarket" className="hidden md:flex items-center gap-2 text-accent-500 font-bold hover:text-accent-600 transition-colors">
                Hemmesini gör <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
              {[
                { label: "Gök önümler", count: "100+ Haryt", img: "https://images.unsplash.com/photo-1610832958506-aa56368176cf?q=80&w=2670&auto=format&fit=crop" },
                { label: "Süýt önümleri", count: "50+ Haryt", img: "https://images.unsplash.com/photo-1628088062854-d1870b4553da?q=80&w=2670&auto=format&fit=crop" },
                { label: "Elektronika", count: "200+ Haryt", img: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&w=2574&auto=format&fit=crop" },
                { label: "Öý harytlary", count: "150+ Haryt", img: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?q=80&w=2670&auto=format&fit=crop" }
              ].map((cat, i) => (
                <div key={i} className="group relative overflow-hidden rounded-2xl aspect-[4/5] cursor-pointer">
                  <div className="absolute inset-0 bg-gray-900/20 group-hover:bg-gray-900/30 transition-colors z-10"></div>
                  <div
                    className="absolute inset-0 bg-cover bg-center group-hover:scale-105 transition-transform duration-500"
                    style={{ backgroundImage: `url('${cat.img}')` }}
                  ></div>
                  <div className="absolute bottom-0 inset-x-0 p-6 z-20 bg-gradient-to-t from-black/80 to-transparent">
                    <h3 className="text-white font-bold text-lg mb-1">{cat.label}</h3>
                    <span className="text-white/80 text-xs font-medium">{cat.count}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section id="download" className="py-24 bg-brand-900 relative overflow-hidden">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5"></div>
          <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">Söwda etmäge taýýarmy?</h2>
            <p className="text-lg text-brand-100 mb-10 max-w-2xl mx-auto">
              Umytly Market programmasyny ýükläp alyň we ilkinji sargydyňyzy belläň. Size garaşýarys!
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="https://play.google.com/store/apps/details?id=tm.com.hs.umytlymarket"
                className="flex items-center gap-3 bg-white text-brand-900 px-8 py-4 rounded-xl font-bold hover:bg-gray-100 transition-colors shadow-xl"
              >
                <Smartphone className="w-6 h-6 text-accent-500" />
                <div className="text-left">
                  <span className="block text-[10px] font-medium uppercase tracking-wider text-gray-500">Hazir Yukle</span>
                  <span className="block text-lg leading-none">Google Play</span>
                </div>
              </Link>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-gray-900 text-gray-400 py-12 border-t border-gray-800">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center text-brand-900 font-bold">U</div>
                <span className="text-xl font-bold text-white tracking-tight">Umytly Market</span>
              </div>
              <p className="text-sm max-w-sm mb-6">
                Umytly Market - Siziň ynamly online söwda nokadyňyz. Ähli harytlar bir ýerde, amatly bahadan.
              </p>
            </div>

            <div>
              <h4 className="text-white font-bold mb-4">Müşderi Hyzmaty</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">Biz Barada</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Eltip bermek</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Yzyna gaýtarmak</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Kömek merkezi</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-bold mb-4">Habarlaşyň</h4>
              <ul className="space-y-2 text-sm">
                <li>Ashgabat, Turkmenistan</li>
                <li><a href="mailto:mobitvamobitvov@gmail.com" className="hover:text-white transition-colors">mobitvamobitvov@gmail.com</a></li>
              </ul>
            </div>
          </div>

          <div className="pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center gap-4 text-xs">
            <span>&copy; {new Date().getFullYear()} Umytly Market. Ähli hukuklar goralan.</span>
            <div className="flex gap-6">
              <a href="#" className="hover:text-white transition-colors">Gizlinlik syýasaty</a>
              <a href="#" className="hover:text-white transition-colors">Ulanyş şertleri</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

