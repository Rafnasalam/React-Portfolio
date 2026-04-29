import 'boxicons/css/boxicons.min.css';

const Header = () => {
  // Function to toggle mobile menu
  const toggleMobileMenu = () => {
    //Get mobile menu element
    const mobileMenu = document.getElementById('mobileMenu')
    if(mobileMenu.classList.contains('hidden')){
      mobileMenu.classList.remove('hidden');
    } else {
      mobileMenu.classList.add('hidden');
    }
  }

  return (
    <header className="flex justify-between items-center py-4 px-4 lg:px-20">

      <h1 className="text-3xl md:text-4xl lg:text-4xl font-serif m-0">
      Portfolio
      </h1>

      {/* Navigation */}
      <nav className="hidden md:flex items-center gap-12">
        <a className= "text-base tracking-wider transition-colors hover:text-gray-300 z-50" href="#home">Home</a>
        <a className= "text-base tracking-wider transition-colors hover:text-gray-300 z-50" href="#about">About</a>
        <a className= "text-base tracking-wider transition-colors hover:text-gray-300 z-50" href="#skill">Skills</a>
        <a className= "text-base tracking-wider transition-colors hover:text-gray-300 z-50" href="#project">Projects</a>
      </nav>

      <button className="hidden md:block bg-[#a7a7a7] text-black py-3 px-8 rounded-full border-none font-serif transition-all duraction-500 hover:bg-white cursor-pointer z-50">
        <a href="#contact">Let's Connect</a>
      </button>

      {/* Mobile Menu Button */}
      <button onClick={toggleMobileMenu} className='md:hidden text-3xl p-2 z-50'>
        <i class="bx bx-menu" />
      </button>

      {/* Mobile Menu - Hiiden by default */}
      <div id='mobileMenu' className='hidden fixed top-16 bottom-0 right-0 left-0 p-5 md:hidden z-40 bg-black bg-opacity-50 backdrop-blur- md'>
        <nav className='flex flex-col gap-6 items-center'>
        <a className= "text-base tracking-wider transition-colors hover:text-gray-300 z-50" href="#home">Home</a>
        <a className= "text-base tracking-wider transition-colors hover:text-gray-300 z-50" href="#about">About</a>
        <a className= "text-base tracking-wider transition-colors hover:text-gray-300 z-50" href="#skill">Skills</a>
        <a className= "text-base tracking-wider transition-colors hover:text-gray-300 z-50" href="#project">Projects</a>
        </nav>
      </div>   

    </header>
  )
}

export default Header
