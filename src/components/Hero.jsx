import Spline from '@splinetool/react-spline';

const Hero = () => {
  return (
    <main className="flex lg:mt-20 flex-col lg:flex-row items-center justify-between min-h-[calc(90vh-6rem)]">

      <div className="max-w-xl ml-[5%] z-10 mt-[50%] md:mt-[60%] lg:mt-0">
        {/*Main Heading */}
        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-serif tracking-wider">
            Hi, I'm Rafna Salam <br />
            <span className="text-[#cc5f5f]">Web Developer</span>
        </h1>

        <p className="text-base sm:text-lg tracking-wider text-gray-400 max-w-[25rem] lg:max-w-[30rem]">
        Software Engineer . UI/UX Designer . Frontend Developer . Data Analysis
        </p>

      {/*Buttons*/}
      <div className="flex gap-8 mt-5 ">
        <a className= 'border border-[#2a2a2a] py-2 sm:py-3 px-4 sm:px-5 rounded-full sm:text-lg text-sm font-semibold tracking-wider transition-all duration-300 hover:bg-[#1a1a1a]' href="https://drive.google.com/file/d/17G2L7LYJWLGpiCGWX3e7Ti3cNlD84hbK/view?usp=sharing">
        View Resume <i class='bx bx-link-external'></i>
          </a>
        
          <a className= 'border border-[#2a2a2a] py-2 sm:py-3 px-8 sm:px-10 rounded-full sm:text-lg text-sm font-semibold tracking-wider transition-all duration-300 hover:bg-[#1a1a1a] bg-gray-300 text-black hover:text-white' href="#project">
          Explore Projects <i class='bx bx-link-external'></i>
          </a>
      </div>
    </div>

    {/*3D Image*/}
    <Spline className='absolute lg:top-0 top-[-20%] bottom-0 lg:left-[25%] sm:left-[-2%] h-full' scene= 'https://prod.spline.design/xT2D5-PXRdX9r7gu/scene.splinecode'/>

    </main>
  )
}

export default Hero
