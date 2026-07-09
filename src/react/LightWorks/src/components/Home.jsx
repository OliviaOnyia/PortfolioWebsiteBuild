function Home () {
    return (
        <>
             {/* <!--Showcase Area--> */}

    <main class="showcase-grid">

        {/* <!--Technical Artist Showcase--> */}
        <section class="column"> 

            <h2>Technical Artist Showcase</h2>

            <div class="tech-links">
                <a href="/src/pages/technical-projects/PythonToolDev.html" class="tech-card">
                    Python Tool Development
                </a>

                <a href="/src/pages/technical-projects/UnrealBluePrints.html#blueprints" class="tech-card">
                    Unreal Blueprints
                </a> 

                <a href="/src/pages/technical-projects/FullProjects.html#projects" class="tech-card">
                    Full Projects
                </a>    
            </div>

        </section> 

        {/* <!--3D Artist Showcase--> */}
        <section class="column"> 

            <h2>3D Artist Showcase</h2>

            <div class="card-stack">
                
                <a href="/src/pages/3d-projects/EnvironmentPiece.html" class="placeholder-card">
                    Environment Art
                </a>
                
                <a href="/src/pages/3d-projects/ModularKit.html" class="placeholder-card">
                    Modular Kits  
                </a>

                <a href="/src/pages/3d-projects/ConceptArt.html" class="placeholder-card">
                    Concept Art
                </a>

            </div>

        </section> 

        {/* <!--Composer Showcase--> */}
        <section class="column"> 

            <h2>Composer Showcase</h2>

            <div class="media-box">
                
                <video controls>
                    {/* <source src="audio/composer-showcase.mp4" type="video/mp4"> */}
                    Your browser does not support the video tag.
                </video>

            </div>

        </section>

    </main>
        </>
    )
}

export default Header