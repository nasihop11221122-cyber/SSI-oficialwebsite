// import React from 'react'
// import ProjectStart from '../components/sections/ProjectsSection/ProjectStart.jsx'
// import ProjectDetails from '../components/sections/ProjectsSection/ProjectDetails.jsx'

// const Projects = () => {
//   return (

//     <main className='bg-secondary px-3 p-[152px_0px_120px]'>

//         <ProjectStart />
//         <ProjectDetails />
      
//     </main>
//   )
// }

// export default Projects


import React from "react";
import { Helmet } from "react-helmet-async";

import ProjectStart from "../components/sections/ProjectsSection/ProjectStart.jsx";
import ProjectDetails from "../components/sections/ProjectsSection/ProjectDetails.jsx";

const Projects = () => {
  return (
    <>
      {/* ───────────── SEO ───────────── */}
      <Helmet>
        <title>Our Projects | SSI Bannu Software House</title>

        <meta
          name="description"
          content="Explore projects completed by SSI Bannu. We build modern websites, software solutions and digital products for businesses in Bannu and beyond."
        />

        <meta
          name="keywords"
          content="SSI Bannu projects, software house projects Bannu, web development projects, IT company portfolio"
        />

        <link
          rel="canonical"
          href="https://www.ssibannu.com/projects"
        />

        <meta property="og:title" content="Our Projects | SSI Bannu" />
        <meta
          property="og:description"
          content="View real projects built by SSI Bannu software house."
        />
        <meta property="og:type" content="website" />
        <meta
          property="og:url"
          content="https://www.ssibannu.com/projects"
        />
        <meta
          property="og:image"
          content="https://res.cloudinary.com/dzo12ba3f/image/upload/v1777612042/ssiLogo_xzv8qq.png"
        />
      </Helmet>

      {/* ───────────── PAGE CONTENT ───────────── */}
      <main className="bg-secondary px-3 p-[152px_0px_120px]">
        <ProjectStart />
        <ProjectDetails />
      </main>
    </>
  );
};

export default Projects;
