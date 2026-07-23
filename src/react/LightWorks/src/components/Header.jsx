//function Header () {
  //  return (
        <>
             {/* <!--Hero Banner--> */}
    {/* class="hero" <!--This is where the photo gallery banner header will be--> */}

        {/* <div class="slides">
            <img src="images/banner1.jpg" class="slide active" alt="">
            <img src="images/banner2.jpg" class="slide" alt="">
            <img src="images/banner3.jpg" class="slide" alt="">
        </div> */}

       {/* <div class ="hero-overlay">
            <h1 class="hero-title">Olivia Onyia</h1>
            {/* <div class="divider"></div> <!--This is the divider line between the title and the subtitle--> */}
            
      {/*      <h4>
                Technical Artist | 
                3D Artist | 
                Composer
            </h4>
        </div>     */}

  
        </>
   // )
//}     

//export default Header


import React from 'react';

function Header() {
  return (
    <header className="hero">
      <div className="slides">
        <img src="/images/banner1.jpg" className="slide active" alt="Banner 1" />
        <img src="/images/banner2.jpg" className="slide" alt="Banner 2" />
        <img src="/images/banner3.jpg" className="slide" alt="Banner 3" />
      </div>

      <div className="hero-overlay">
        <h1 className="hero-title">Olivia Onyia</h1>
        <div className="divider"></div>
        <h4>
          Technical Artist | 3D Artist | Composer
        </h4>
      </div>
    </header>
  );
}

export default Header;

// [
//   {src: './myimage.png'},
//   {src: './myimage2.png'}
// ]


// function NewHeader(props) {
//   return (
//     <header className="hero">
//       <div className="slides">
//         {
//           props.map((index, props) => {
//             return (
//               <img src={props.src} className="slide active" alt={`Banner ${index}`} />
       
//             )
//           })
//         }</div>

//       <div className="hero-overlay">
//         <h1 className="hero-title">Olivia Onyia</h1>
//         <div className="divider"></div>
//         <h4>
//           Technical Artist | 3D Artist | Composer
//         </h4>
//       </div>
//     </header>
//   );
// }

// export default Header;