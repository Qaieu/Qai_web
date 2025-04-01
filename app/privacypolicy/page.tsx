import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy | QAi",
  description: "Read our privacy policy to understand how we collect and use your data.",
};


export default function page() {


  return (
    <div className="wrapper">
      <div className="h-[25vh] mt-10 w-full justify-center items-center flex flex-col border-b-[1px] border-white/20 mb-20">
        <h1 className="text-5xl ">privacy policy</h1>
      </div>
      <div className="flex flex-col gap-10 pb-20">
        <h2>I. General Information</h2>
        <ol>
          <li>
            The operator of the <a href="https://qai.eu">https://qai.eu</a> website is qAi Simple Joint-Stock Company,
            with its registered office at ul.Mikołaja Kajki 10-12, 10-547 Olsztyn, entered into the Register of Entrepreneurs
            under KRS no. 0001067239, NIP: 9662184593, REGON: 52683914900000. You can contact the company by email at:
            <a href="mailto:hello@qai.eu">hello@qai.eu</a> or by phone at +48 799 220 330 (hereinafter referred to as “Service Operator”).
          </li>
          <li>
            The Service obtains information about users and their activities in the following ways:
            <ul>
              <li>by saving the information voluntarily provided by users in forms made available within the Service,</li>
              <li>by using cookies stored on end-user devices.</li>
            </ul>
          </li>
        </ol>

        <h2>II. Information Collected in Forms</h2>
        <ol>
          <li>The Service collects information voluntarily provided by the user.</li>
          <li>
            In addition to the information referred to in item 1, the Service stores information about the connection parameters:
            the timestamp of the connection and the user’s IP address.
          </li>
          <li>
            In the contact form, the user voluntarily provides contact details – an email address or a phone number.
            Providing this information is understood as a clear action confirming consent (within the meaning of Article 4(11)
            of Regulation (EU) 2016/679 of the European Parliament and of the Council of 27 April 2016 on the protection of
            natural persons with regard to the processing of personal data and on the free movement of such data, and repealing
            Directive 95/46/EC – known as GDPR) to its processing by the Service Operator for the purpose of establishing contact
            and providing answers to any questions asked.
          </li>
        </ol>

        <h2>III. Cookie Information</h2>
        <p>The Service uses cookies.</p>
        <p>
          Cookies are small text files saved on the user’s device when using our website. They enable, among other things,
          the proper functioning of the Service, personalization of content, analysis of website traffic, and the maintenance
          of user sessions.
        </p>
        <p><strong>How cookies are used and the types of cookies employed:</strong></p>
        <ul className="space-y-2">
          <li>
            <strong>- Essential cookies:</strong> Enable basic functions of the Service, such as logging in,
            navigation, or accessing secure areas of the site. They are necessary for the proper functioning of the site.
          </li>
          <li>
            <strong>- Analytical cookies:</strong> Used to collect anonymous information about how the Service is used,
            allowing us to improve its performance and optimize content. Our website uses analytical tools such as
            Google Analytics and SE rank.
          </li>
          <li>
            <strong>- Functional cookies:</strong> Ensure better adaptation of the site to the user’s preferences,
            for example by remembering language or regional settings.
          </li>
          <li>
            <strong>- Advertising cookies:</strong> Allow displaying advertisements tailored to the user’s interests
            and measuring the effectiveness of marketing campaigns.
          </li>
        </ul>

        <h2>IV. Personal Data</h2>
        <ol>
          <li>
            The administrator of personal data collected via the Service is the Service Operator.
          </li>
          <li>
            You can contact the administrator regarding data protection matters at the email address: [__],
            with the note “Personal Data Protection.”
          </li>
          <li>
            In accordance with the provisions of Regulation (EU) 2016/679 of the European Parliament and of the Council
            of 27 April 2016 on the protection of natural persons with regard to the processing of personal data and on
            the free movement of such data, and repealing Directive 95/46/EC (OJ EU L 119, 04.05.2016, p. 1) (hereinafter
            referred to as "GDPR"), the personal data of users of the Service is processed on the basis of
            Article 6(1)(a) GDPR for the purpose of responding to inquiries sent via the contact form – until the communication
            is concluded or until the consent given is withdrawn.
          </li>
          <li>
            Service users have the following rights in relation to the processing of their personal data,
            to the extent provided by the GDPR:
            <ul>
              <li>the right to access their personal data;</li>
              <li>the right to withdraw consent at any time, without affecting the lawfulness of processing
                carried out on the basis of consent before its withdrawal;
              </li>
              <li>the right to request restriction of processing;</li>
              <li>the right to have data rectified;</li>
              <li>the right to have data erased (the “right to be forgotten”);</li>
              <li>the right to data portability.</li>
            </ul>
          </li>
          <li>
            Users of the Service also have the right to object to processing carried out on the basis of Article 6(1)(f) GDPR (if applicable).
          </li>
          <li>
            A user of the Service also has the right to lodge a complaint with the President of the Personal Data Protection Office
            if they believe that the processing of their personal data by the Service Operator violates the provisions of the GDPR,
            the Polish Act of May 10, 2018 on the protection of personal data (Journal of Laws of 2018, item 1000 as amended),
            and any other national regulations serving to implement the GDPR.
          </li>
          <li>
            The personal data of users of the Service will not be processed in a manner involving automated decision-making,
            including profiling.
          </li>
          <li>
            Recipients of personal data may include other entities cooperating with the Administrator in achieving the
            processing purposes specified in item 3 above, in particular:
            <ul>
              <li>entities providing legal services for the Service Operator;</li>
              <li>entities authorized to process data under applicable law (in particular courts and state authorities);</li>
              <li>
                entities providing other services to the Service Operator, including:
                <ul>
                  <li>IT services,</li>
                  <li>audit and control services,</li>
                  <li>document destruction services.</li>
                </ul>
              </li>
            </ul>
          </li>
          <li>
            Personal data will not be transferred to third countries (outside the European Union or the European Economic Area)
            or to international organizations. Should the need for such a transfer arise, it will be carried out
            in accordance with Chapter V of the GDPR.
          </li>
          <li>
            Providing personal data by the user of the Service is voluntary, but it is necessary in order to provide
            responses to inquiries submitted via the contact form.
          </li>
        </ol>
      </div>
    </div>
  )
}