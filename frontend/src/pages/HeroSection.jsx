import React from 'react'

const HeroSection = () => {
    return (
        <section className="relative w-full overflow-hidden">
            <div className="relative bg-gradient-to-r from-brand-navy via-brand-navy-dark to-brand-navy transition-all duration-500">
                <div className="absolute inset-0 opacity-10">
                    <div className="absolute top-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl translate-x-1/2 -translate-y-1/2">
                    </div>
                    <div className="absolute bottom-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl -translate-x-1/2 translate-y-1/2">
                    </div>
                </div><div>
                    <div className="md:hidden">
                        <div className="relative w-full h-[180px] sm:h-[220px]">
                            <img alt="NCERT Books Collection" fetchPriority="high" decoding="async" data-nimg="fill" className="object-cover" src="https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=800&amp;q=80" />
                            <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/20">
                            </div>
                        </div>
                        <div className="px-4 py-5 text-center">
                            <h2 className="text-xl sm:text-2xl font-bold text-white mb-2 leading-tight" >NCERT Books Collection</h2>
                            <p className="text-white/90 text-sm sm:text-base mb-4">Get all NCERT books for Class 1-12 at the best prices. Free delivery on orders above ₹499!</p><div ><a className="inline-flex items-center gap-2 bg-white text-brand-navy px-5 py-2.5 rounded-lg font-semibold hover:bg-gray-100 transition-colors shadow-lg text-sm" href="/books?category=ncert">Shop Now
                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-chevron-right h-4 w-4"><path d="m9 18 6-6-6-6"></path></svg></a>
                            </div>
                        </div>
                    </div>
                    <div className="hidden md:block h-[400px] lg:h-[450px]">
                        <div className="max-w-7xl mx-auto px-4 h-full flex items-center">
                            <div className="flex flex-row items-center justify-between w-full gap-8">
                                <div className="flex-1 text-left z-10"><h2 className="text-4xl lg:text-5xl font-bold text-white mb-4 leading-tight">NCERT Books Collection</h2>
                                <p className="text-white/90 text-lg mb-6 max-w-xl">Get all NCERT books for Class 1-12 at the best prices. Free delivery on orders above ₹499!</p><div ><a className="inline-flex items-center gap-2 bg-white text-brand-navy px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors shadow-lg hover:shadow-xl" href="/books?category=ncert">Shop Now
                                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-chevron-right h-5 w-5"><path d="m9 18 6-6-6-6"></path></svg></a>
                                </div>
                                </div>
                                <div className="flex-shrink-0 relative">
                                    <div className="relative w-[280px] lg:w-[350px] h-[200px] lg:h-[280px] rounded-xl overflow-hidden shadow-2xl">
                                        <img alt="NCERT Books Collection" fetchPriority="high" decoding="async" data-nimg="fill" className="object-cover" src="https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=800&amp;q=80" />
                                    </div>
                                    <div className="absolute -top-4 -right-4 w-20 h-20 bg-brand-yellow/30 rounded-full blur-xl">
                                    </div>
                                    <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-brand-pink/30 rounded-full blur-xl">
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <button className="absolute left-2 md:left-4 top-1/2 -translate-y-1/2 w-10 h-10 md:w-12 md:h-12 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center text-white transition-colors backdrop-blur-sm z-10" aria-label="Previous slide">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-chevron-left h-5 w-5 md:h-6 md:w-6"><path d="m15 18-6-6 6-6"></path></svg>
                </button>
                <button className="absolute right-2 md:right-4 top-1/2 -translate-y-1/2 w-10 h-10 md:w-12 md:h-12 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center text-white transition-colors backdrop-blur-sm z-10" aria-label="Next slide">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-chevron-right h-5 w-5 md:h-6 md:w-6"><path d="m9 18 6-6-6-6"></path></svg>
                </button>
                <div className="absolute bottom-2 md:bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-2 z-10">
                    <button className="h-2 rounded-full transition-all duration-300 w-8 bg-white" aria-label="Go to slide 1">

                    </button>
                    <button className="h-2 rounded-full transition-all duration-300 w-2 bg-white/50 hover:bg-white/70" aria-label="Go to slide 2">
                    </button>
                    <button className="h-2 rounded-full transition-all duration-300 w-2 bg-white/50 hover:bg-white/70" aria-label="Go to slide 3">
                    </button>
                    <button className="h-2 rounded-full transition-all duration-300 w-2 bg-white/50 hover:bg-white/70" aria-label="Go to slide 4">
                    </button>
                </div>
            </div></section>
    )
}

export default HeroSection