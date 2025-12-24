import React from "react";

import MacIcon from "../../../public/mac-icon.png";
import MeterIcon from "../../../public/icon-meeter.png.png";
import CodeRunnerIcon from "../../../public/icon-coderunner.png.png";
import CodeRunner from "../../../public/coderunner@2x.png.png";
import Meter from "../../../public/meeter@2x.png.png";
import CMm from "../../../public/cmm-big@2x.png.png";
import Image from "next/image";

const YourSetappjourney = () => {
  return (
    <div className="your-setapp-journy-section w-full">
      <div className="w-full space-y-22 max-w-8xl mx-auto mb-5">
        <div className="flex items-center justify-between">
          <h2 className="font-semibold text-4xl">What you get on Setapp.</h2>
          <p className="text-base">
            With a single monthly subscription at $9.99, you get 240+ apps for your
            Mac.
          </p>
        </div>
        <div className="">
          <div className="bg-[#DF96AE] px-9 pt-15 rounded-xl mb-5">
            <div className="flex items-center gap-3 px-5">
              <div>
                <Image src={MacIcon} alt="Mac Icon" width={60} height={60} />
              </div>
              <div className="flex flex-col justify-between text-[#26262B]">
                <h3 className="font-semibold text-xl">Keep your Mac clean</h3>
                <p className="text-base">
                  Remove junk, scan for malware, wipe email attachments
                </p>
              </div>
            </div>
            <div className="w-full h-full">
              <Image src={CMm} alt="CMM Icon" className="w-full h-full" />
            </div>
          </div>
          <div className="flex gap-5">
            <div className="flex-1 bg-[#F4F0E4] rounded-2xl">
              <div>
                <Image
                  src={CodeRunner}
                  alt="CodeRunner Icon"
                  className="w-full h-full"
                />
              </div>
              <div className="px-14 pb-15">
                <div>
                  <Image src={CodeRunnerIcon} alt="CodeRunner Small Icon" />
                </div>
                <div className="text-[#26262B] px-2 mt-4">
                  <h4 className="font-semibold text-xl">Write code</h4>
                  <p className="text-base">
                    Create applications in more than 25 languages
                  </p>
                </div>
              </div>
            </div>

            <div className="flex-1 bg-[#384C75] rounded-2xl">
              <div className="px-14 pt-15">
                <div>
                  <Image src={MeterIcon} alt="CodeRunner Small Icon" />
                </div>
                <div className="text-[#FFFFFF] px-2 mt-4">
                  <h4 className="font-semibold text-xl">Join meetings in a click</h4>
                  <p className="text-base">
                    Quickly access links to your meetings from menu bar
                  </p>
                </div>
              </div>
              <div>
                <Image src={Meter} alt="CodeRunner Icon" className="w-full h-full" />
              </div>
            </div>
          </div>
        </div>
        <div className="flex items-center justify-center gap-2 font-medium text-lg">
          <span><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <line x1="5" y1="12" x2="19" y2="12"></line>
            <polyline points="12 5 19 12 12 19"></polyline>
          </svg>
          </span> <div>View all superpowers</div>
        </div>
        <div className="flex items-center justify-between">
          <h2 className="font-semibold text-4xl">Your Setapp journey.</h2>
          <p className="text-base">
            Type in your task into Setapp search and get instant app
            recommendations.
          </p>
        </div>
      </div>
    </div>
  );
};

export default YourSetappjourney;
