export default function Footer() {
  return (
    <footer className="bg-primary text-white/50 border-t">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Contact Info */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">
            | Contact Info
          </h3>
          <p className="mb-2">
            <span className="font-medium">Address:</span> <br />
            No. 8 Family Support, Gero Road Kerana, Bukuru, Jos South,
            <br /> Plateau State, Nigeria
          </p>
          <p className="mb-2">
            <span className="font-medium">Email:</span> <br />
            <a href="mailto:contact@irs.zm.gov.ng" className="hover:underline">
              hidayatussibyanacademy@gmail.com
            </a>{" "}
            <br />
            {/* <a href="mailto:info@irs.zm.gov.ng" className="hover:underline">
              info@irs.zm.gov.ng
            </a> */}
          </p>
          <p>
            <span className="font-medium">Phone:</span> <br />
            +234 913 401 1105 &nbsp;
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">
            | Quick Links
          </h3>
          <ul className="space-y-2">
            <li>
              <a
                href="#"
                className="hover:underline border- border-secondary/50 pb-1 inline-block"
              >
                Mission & Vision
              </a>
              <hr />
            </li>
            <li>
              <a
                href="#"
                className="hover:underline border- border-secondary/50 pb-1 inline-block"
              >
                Partners Guidelines
              </a>
              <hr />
            </li>

            <li>
              <a
                href="#"
                className="hover:underline border- border-secondary/50 pb-1 inline-block"
              >
                Partners login
              </a>
              <hr />
            </li>
          </ul>
        </div>

        {/* External Links */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">
            | External Links
          </h3>
          <ul className="space-y-2">
            <li>
              <a
                href="#"
                className="hover:underline border- border-secondary/50 pb-1 inline-block"
              >
                Next Consult Int'l Real Home LTD
              </a>
              <hr />
            </li>
            <li>
              <a
                href="#"
                className="hover:underline border- border-secondary/50 pb-1 inline-block"
              >
                Daru Hadith
              </a>
              <hr />
            </li>
            <li>
              <a
                href="#"
                className="hover:underline border- border-secondary/50 pb-1 inline-block"
              >
                Drarul Hikma Academy
              </a>
              <hr />
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="bg-primary  border-t border-gray-400 text-white/50 text-center py-3 text-sm">
        © {new Date().getFullYear()} Hidayatus-sibyan Academy Powered By{" "}
        <a
          href="https://www.linkedin.com/in/abubakar-salihu-baba-5434aa286"
          className="font-medium underline hover:text-gray-200"
        >
          Abubakar Salihu Baba
        </a>
      </div>
    </footer>
  );
}
