import DirectionalArea from "@/components/projects/directional-area";

export default function Projects() {
  return (
    <section className="relative flex flex-col items-stretch gap-6 w-full bg-carbon-black">

      <DirectionalArea
        href={"https://marabunta.co"}
        label="marabunta.co"
        description={
          "Redesign and reimplementation of the Agency's Website. Technology migration and redesign with a focus on design interaction and identity in exclusivity while maintaining the brand."
        }
        tags={["Web", "UX/UI", "Interaction Design", "CI/CD"]}
      />
      {/*<DirectionalArea
        href={"https://clinivital.com.co"}
        label="clinivital.com.co"
        description={
          "Custom design and implementation of the clinic's website. Migration from Wordpress original draft to a more adaptive pure code implementation with continuous deployment and email customization."
        }
        tags={["Web", "UX/UI", "Interaction Design", "CI/CD", "CMS", "SEO"]}
      />*/}
      <DirectionalArea
        href={"https://tierraposible.org"}
        label="tierraposible.org"
        description={
          "Redesign and reimplementation of the Foundation's Website. Technology migration and redesign with a focus on design interaction and identity in openness and grounded in humanity while maintaining the brand."
        }
        tags={["Web", "UX/UI", "Interaction Design"]}
      />
      <DirectionalArea
        href={"https://gesprode.org.co"}
        label="gesprode.org.co"
        description={
          "Complete rebrand, redesign and reimplementation, with a heavy focus on technology migration. At the core of the website, a CMS module enabling the Product Oners to maintain certain content of the website without carryover charges."
        }
        tags={["Web", "UX/UI", "Interaction Design", "CI/CD", "CMS", "SEO"]}
      />
      {/*<DirectionalArea
        href={"/projects/vallexplora"}
        label="Vallexplora"
        description={
          "A mobile app created with Flutter and Unity AR to foster the tourisim in the department of Valle del Cauca. Designed and built from the ground up coupled with a full academic investigation exploring accessibility and tourisim as an economical engine."
        }
        tags={["Web", "Mobile", "AR", "Hybrid Platform", "UX/UI", "Interaction Design"]}
      />*/}
      <DirectionalArea
        href={"https://github.com/eggsforbacon/ar.loteriadelvalle.com"}
        label="Loteria del Valle"
        description={
          "App to foster the good use of the Loteria del Valle tickets along with its security features. Used secondarily as a platform to remain updated with the Beneficiencia del Valle and Lotería del Valle"
        }
        tags={["Mobile", "AR", "UX/UI", "Interaction Design"]}
      />
    </section>
  );
}
