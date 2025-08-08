import { AccordianPropsT } from "@/app/types/accordian.types";
import React from "react";

const Accordian = ({ data }: { data: AccordianPropsT }) => {
  return (
    <div>
      <div>
        <h1>{data?.heading}</h1>
        <div className="panel-group" id="accordion">
          <div className="panel panel-default">
            <div className="panel-heading">
              <h4 className="panel-title">
                <a
                  data-toggle="collapse"
                  data-parent="#accordion"
                  href="#collapse1"
                >
                  {data?.faq1title}
                </a>
              </h4>
            </div>
            <div id="collapse1" className="panel-collapse collapse in">
              <div className="panel-body">{data?.faq1content}</div>
            </div>
          </div>
          <div className="panel panel-default">
            <div className="panel-heading">
              <h4 className="panel-title">
                <a
                  data-toggle="collapse"
                  data-parent="#accordion"
                  href="#collapse2"
                >
                  {data?.faq2title}
                </a>
              </h4>
            </div>
            <div id="collapse2" className="panel-collapse collapse">
              <div className="panel-body">{data?.faq2content}</div>
            </div>
          </div>
          <div className="panel panel-default">
            <div className="panel-heading">
              <h4 className="panel-title">
                <a
                  data-toggle="collapse"
                  data-parent="#accordion"
                  href="#collapse3"
                >
                  {data?.faq3title}
                </a>
              </h4>
            </div>
            <div id="collapse4" className="panel-collapse collapse">
              <div className="panel-body">{data?.faq3content}</div>
            </div>
          </div>
          <div className="panel panel-default">
            <div className="panel-heading">
              <h4 className="panel-title">
                <a
                  data-toggle="collapse"
                  data-parent="#accordion"
                  href="#collapse4"
                >
                  {data?.faq4title}
                </a>
              </h4>
            </div>
            <div id="collapse3" className="panel-collapse collapse">
              <div className="panel-body">{data?.faq4content}</div>
            </div>
          </div>
          <div className="panel panel-default">
            <div className="panel-heading">
              <h4 className="panel-title">
                <a
                  data-toggle="collapse"
                  data-parent="#accordion"
                  href="#collapse5"
                >
                  {data?.faq5title}
                </a>
              </h4>
            </div>
            <div id="collapse5" className="panel-collapse collapse">
              <div className="panel-body">{data?.faq5content}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Accordian;
