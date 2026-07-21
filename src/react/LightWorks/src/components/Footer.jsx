// function Footer () {
//     return (
//         <div className="footer">
//             <div className="footer-content">
//                 <p>Olivia Onyia</p>

//                 <p>oliviaonyiamusic@gmail.com</p>

//                 <p>Technical Artist | 3D Artist | Composer</p>

//                 <div className="social-icons">
//                     <a href="https://www.artstation.com/yourprofile"
//                         target="_blank"> 
//                         {/* <!--dont forget to put artstaion link profile here--> */}

//                         <i className="fab fa-artstation"></i>

//                     </a> 

//                     <a href="https://www.linedin.com/in/yourprofile"
//                         target="_blank"> 
//                         {/* <!--dont forget to put linkedin link profile here--> */}

//                         <i className="fab fa-linkedin"></i> 
//                     </a>

//                     <a href="https://www.instagram.com/yourprofile"
//                         target="_blank"> 
//                         {/* <!--dont forget to put instagram link profile here--> */}

//                         <i className="fab fa-instagram"></i>
//                     </a>

//                     <a href="https://www.youtube.com/yourprofile"
//                         target="_blank"> 
//                         {/* <!--dont forget to put youtube link profile here--> */}

//                         <i className="fab fa-youtube"></i>
//                     </a>
//                 </div>
//             </div>
//         </div>
//     )
// }

// export default Footer

import React from 'react';

 function Footer() {
  return (
    <footer>
      <div className="footer-content">
        <p>Olivia Onyia</p>
        <p>oliviaonyiamusic@gmail.com</p>
        <p>Technical Artist | 3D Artist | Composer</p>

        <div className="social-icons">
          <a href="https://www.artstation.com/yourprofile" target="_blank" rel="noreferrer">
            {/* ArtStation Link */}
            <i className="fab fa-artstation"></i>
          </a>

          <a href="https://www.linkedin.com/in/yourprofile" target="_blank" rel="noreferrer">
            {/* LinkedIn Link */}
            <i className="fab fa-linkedin"></i>
          </a>

          <a href="https://www.instagram.com/yourprofile" target="_blank" rel="noreferrer">
            {/* Instagram Link */}
            <i className="fab fa-instagram"></i>
          </a>

          <a href="https://www.youtube.com/yourprofile" target="_blank" rel="noreferrer">
            {/* YouTube Link */}
            <i className="fab fa-youtube"></i>
          </a>
        </div>
      </div>
    </footer>
  );
} 
export default Footer;