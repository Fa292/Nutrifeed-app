const Home = () => {
  return (
    <>
    <section className="bg-[#faf9f8] px-5 py-40">
      <div className="grid md:grid-cols-2 gap-10 items-center">
        <div>
          <p className="
            text-4xl md:text-6xl
            font-bold
            text-primary
          ">Cut Your Poultry Feed Cost by <span className="text-[#82533d]">40%</span> with Sustainable BSF Feed</p>
          <p className="mt-4 text-lg text-[#414844] ">Harness the power of Black Soldier Fly larvae to grow healthier birds while drastically reducing your overhead costs. Nature's perfect protein for the modern agrarian.</p>
          <div>
            <button
              type="button"
              className="bg-[#012d1d]  text-white px-10 py-4 rounded-xl font-body font-medium transition-colors duration-200 min-h-10 cursor-pointer hover:bg-[#1b4332] mt-6">Get Started →</button>
            <button
              type="button"
              className="
              mt-6 ml-4
              px-10 py-4
              rounded-xl
              border
              border-outlineVariant/30
              text-[#82533d]
              font-body font-medium
              cursor-pointer
              transition-colors duration-200
              hover:bg-[#82533d] hover:text-white
            ">Watch Demo</button>
          </div>
        </div>
        <div className="relative">
          <img src="/assets/poultry.png" alt="" className="rounded-xl hover:-rotate-2 w-full h-auto transition-transform duration-300" />
          <div className="
          absolute bottom-6 left-6
          bg-white p-4 rounded-2xl
          shadow-[0_8px_24px_rgba(1,45,29,0.06)]
          flex items-center gap-4">
            <div className="w-10 h-10 bg-secondary rounded-full"></div>
            <div>
              <p>40% Savings</p>
              <p>Avg. reduction in costs</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    {/* ── Why Farmers Choose BSF ── */}
    <section className="bg-[#f4f3f2] px-5 py-20">
      <div className="max-w-6xl mx-auto">
        {/* Heading + underline */}
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-bold font-headline text-primary mb-4">
            Why Farmers Choose BSF
          </h2>
          <div className="w-12 h-1 bg-[#012d1d] rounded-full mx-auto"></div>
        </div>

        {/* Cards grid */}
        <div className="grid md:grid-cols-3 gap-6">
          {/* Cost Savings */}
          <div className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-md transition-shadow duration-300">
            <div className="w-14 h-14 rounded-xl bg-[#e8f5e9] flex items-center justify-center mb-6">
              <svg className="w-7 h-7 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18.75a60.07 60.07 0 0115.797 2.101c.727.198 1.453-.342 1.453-1.096V18.75M3.75 4.5v.75A.75.75 0 013 6h-.75m0 0v-.375c0-.621.504-1.125 1.125-1.125H20.25M2.25 6v9m18-10.5v.75c0 .414.336.75.75.75h.75m-1.5-1.5h.375c.621 0 1.125.504 1.125 1.125v9.75c0 .621-.504 1.125-1.125 1.125h-.375m1.5-1.5H21a.75.75 0 00-.75.75v.75m0 0H3.75m0 0h-.375a1.125 1.125 0 01-1.125-1.125V15m1.5 1.5v-.75A.75.75 0 003 15h-.75M15 10.5a3 3 0 11-6 0 3 3 0 016 0zm3 0h.008v.008H18V10.5zm-12 0h.008v.008H6V10.5z" />
              </svg>
            </div>
            <h3 className="text-xl font-bold font-headline text-primary mb-3">Cost Savings</h3>
            <p className="text-onSurfaceVariant font-body leading-relaxed text-[15px]">
              Reduce dependency on expensive soy and fishmeal. BSF larvae provide high-quality protein at a fraction of the market price.
            </p>
          </div>

          {/* Better Growth */}
          <div className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-md transition-shadow duration-300">
            <div className="w-14 h-14 rounded-xl bg-[#fbe9e7] flex items-center justify-center mb-6">
              <svg className="w-7 h-7 text-[#012d1d]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
              </svg>
            </div>
            <h3 className="text-xl font-bold font-headline text-primary mb-3">Better Growth</h3>
            <p className="text-onSurfaceVariant font-body leading-relaxed text-[15px]">
              Natural antimicrobial properties in larvae boost bird immunity and speed up healthy growth cycles for faster turnaround.
            </p>
          </div>

          {/* Eco-Friendly */}
          <div className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-md transition-shadow duration-300">
            <div className="w-14 h-14 rounded-xl bg-[#012d1d] flex items-center justify-center mb-6">
              <svg className="w-7 h-7 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12.75 3.03v.568c0 .334.148.65.405.864l1.068.89c.442.369.535 1.01.216 1.49l-.51.766a2.25 2.25 0 01-1.161.886l-.143.048a1.107 1.107 0 00-.57 1.664c.369.555.169 1.307-.427 1.605L9 13.125l.423 1.059a.956.956 0 01-1.652.928l-.679-.906a1.125 1.125 0 00-1.906.172L4.5 15.75l-.612.153M12.75 3.031a9 9 0 00-8.862 12.872M12.75 3.031a9 9 0 016.69 14.036m0 0l-.177-.529A2.25 2.25 0 0017.128 15H16.5l-.324-.324a1.453 1.453 0 00-2.328.377l-.036.073a1.586 1.586 0 01-.982.816l-.99.282c-.55.157-.894.702-.8 1.267l.073.438c.08.474.49.821.97.821.846 0 1.598.542 1.865 1.345l.215.643m5.276-3.67a9.012 9.012 0 01-5.276 3.67" />
              </svg>
            </div>
            <h3 className="text-xl font-bold font-headline text-primary mb-3">Eco-Friendly</h3>
            <p className="text-onSurfaceVariant font-body leading-relaxed text-[15px]">
              Turn organic waste into high-value feed. Reduce your farm's carbon footprint while improving local soil health.
            </p>
          </div>
        </div>
      </div>
    </section>

    {/* ── Simple Steps to Sustainable Farming ── */}
    <section className="bg-[#faf9f8] px-5 py-20">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold font-headline text-primary mb-4">
          Simple Steps to Sustainable Farming
        </h2>
        <p className="text-onSurfaceVariant font-body mb-16 max-w-lg text-base leading-relaxed">
          Transitioning to Nutrifeed is designed to be seamless. We support you at every stage of the process.
        </p>

        <div className="grid md:grid-cols-3 gap-10">
          {/* Step 1 */}
          <div>
            <div className="w-16 h-16 rounded-full bg-[#e8e6e3] flex items-center justify-center mb-6 shadow-inner">
              <span className="text-2xl font-bold font-headline text-onSurfaceVariant">1</span>
            </div>
            <div className="flex items-center gap-2 mb-2">
              <svg className="w-5 h-5 text-secondary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 00-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 00-16.536-1.84M7.5 14.25L5.106 5.272M6 20.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm12.75 0a.75.75 0 11-1.5 0 .75.75 0 011.5 0z" />
              </svg>
              <h3 className="text-lg font-bold font-headline text-primary">Order larvae</h3>
            </div>
            <p className="text-onSurfaceVariant font-body leading-relaxed text-[15px]">
              Select the high-quality BSF larvae quantity that matches your poultry stock size.
            </p>
          </div>

          {/* Step 2 */}
          <div>
            <div className="w-16 h-16 rounded-full bg-[#e8e6e3] flex items-center justify-center mb-6 shadow-inner">
              <span className="text-2xl font-bold font-headline text-onSurfaceVariant">2</span>
            </div>
            <div className="flex items-center gap-2 mb-2">
              <svg className="w-5 h-5 text-secondary" viewBox="0 0 24 24" fill="currentColor">
                <path d="M8.5 2C6.57 2 5 3.57 5 5.5c0 .73.22 1.41.6 1.97L4 9l1.5 1.5L7 9.5l-.5-1c.5.3 1.05.5 1.66.5h.34c.61 0 1.16-.2 1.66-.5L9.5 9.5l1.5 1L12.5 9l-1.6-1.53c.38-.56.6-1.24.6-1.97C11.5 3.57 9.93 2 8.5 2zm0 2c.83 0 1.5.67 1.5 1.5S9.33 7 8.5 7 7 6.33 7 5.5 7.67 4 8.5 4zM4 11l-2 6h4l1-3 1 3h4l-2-6H4zm10 0l-2 6h4l1-3 1 3h4l-2-6H14z" />
              </svg>
              <h3 className="text-lg font-bold font-headline text-primary">Feed birds</h3>
            </div>
            <p className="text-onSurfaceVariant font-body leading-relaxed text-[15px]">
              Integrate our protein-rich larvae into your daily feeding schedule with ease.
            </p>
          </div>

          {/* Step 3 */}
          <div>
            <div className="w-16 h-16 rounded-full bg-[#e8e6e3] flex items-center justify-center mb-6 shadow-inner">
              <span className="text-2xl font-bold font-headline text-onSurfaceVariant">3</span>
            </div>
            <div className="flex items-center gap-2 mb-2">
              <svg className="w-5 h-5 text-secondary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18L9 11.25l4.306 4.307a11.95 11.95 0 015.814-5.519l2.74-1.22m0 0l-5.94-2.28m5.94 2.28l-2.28 5.941" />
              </svg>
              <h3 className="text-lg font-bold font-headline text-primary">Watch them grow</h3>
            </div>
            <p className="text-onSurfaceVariant font-body leading-relaxed text-[15px]">
              Monitor improved health and growth while tracking your massive feed savings.
            </p>
          </div>
        </div>
      </div>
    </section>

    {/* ── Testimonial ── */}
    <section className="bg-[#012d1d] px-5 py-20">
      <div className="max-w-3xl mx-auto text-center">
        <blockquote className="text-white text-2xl md:text-3xl font-headline font-semibold leading-snug mb-12">
          "Since switching to Nutrifeed's BSF larvae, my monthly expenses have dropped by nearly half. But the best part? My birds have never looked healthier or more energetic."
        </blockquote>

        <div className="flex flex-col items-center">
          <img
            src="/assets/samuel-okon.png"
            alt="Samuel Okon"
            className="w-16 h-16 rounded-full object-cover mb-4 border-2 border-white/30"
          />
          <p className="text-white font-headline font-bold text-lg">Samuel Okon</p>
          <p className="text-white/60 font-body text-sm">
            Master Poultry Farmer, 15+ Years Experience
          </p>
        </div>
      </div>
    </section>

    {/* ── CTA – Feed Calculator ── */}
    <section className="bg-[#f4f3f2] px-5 py-20">
      <div className="max-w-2xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold font-headline text-primary mb-5 leading-snug">
          Ready to Save? Try the Feed Calculator
        </h2>
        <p className="text-onSurfaceVariant font-body leading-relaxed mb-10">
          Input your flock size and current feed costs to see exactly how much you'll save this year with Nutrifeed.
        </p>
        <button
          type="button"
          className="
            inline-flex items-center gap-3
            bg-[#012d1d] text-white
            px-10 py-4 rounded-full
            font-body font-semibold text-base
            cursor-pointer
            transition-all duration-300
            hover:bg-[#1b4332] hover:shadow-xl
            shadow-lg
          "
        >
          <span>Calculate My Savings</span>
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 15.75V18m-7.5-6.75h.008v.008H8.25v-.008zm0 2.25h.008v.008H8.25V13.5zm0 2.25h.008v.008H8.25v-.008zm0 2.25h.008v.008H8.25V18zm2.498-6.75h.007v.008h-.007v-.008zm0 2.25h.007v.008h-.007V13.5zm0 2.25h.007v.008h-.007v-.008zm0 2.25h.007v.008h-.007V18zm2.504-6.75h.008v.008h-.008v-.008zm0 2.25h.008v.008h-.008V13.5zm0 2.25h.008v.008h-.008v-.008zm0 2.25h.008v.008h-.008V18zm2.498-6.75h.008v.008h-.008v-.008zm0 2.25h.008v.008h-.008V13.5zM8.25 6h7.5v2.25h-7.5V6zM12 2.25c-1.892 0-3.758.11-5.593.322C5.307 2.7 4.5 3.65 4.5 4.757V19.5a2.25 2.25 0 002.25 2.25h10.5a2.25 2.25 0 002.25-2.25V4.757c0-1.108-.806-2.057-1.907-2.185A48.507 48.507 0 0012 2.25z" />
          </svg>
        </button>
      </div>
    </section>

    {/* ── Footer ── */}
    <footer className="bg-[#f4f3f2] border-t border-[#e8e6e3] px-5 py-6">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Logo + Name */}
        <div className="flex items-center gap-2">
          <img src="/assets/logo.png" alt="Nutrifeed logo" className="h-5 w-auto" />
          <span className="font-headline font-bold text-primary text-base">Nutrifeed</span>
        </div>

        {/* Links */}
        <div className="flex items-center gap-8 text-sm font-body">
          <a href="#" className="text-onSurfaceVariant underline hover:text-primary transition-colors">Sustainability</a>
          <a href="#" className="text-onSurfaceVariant underline hover:text-primary transition-colors">Contact</a>
          <a href="#" className="text-onSurfaceVariant underline hover:text-primary transition-colors">Privacy</a>
        </div>

        {/* Copyright */}
        <p className="text-onSurfaceVariant text-sm font-body">
          © 2024 BSF Nutrifeed. The Modern Agrarian.
        </p>
      </div>
    </footer>
    </>
  )
}

export default Home