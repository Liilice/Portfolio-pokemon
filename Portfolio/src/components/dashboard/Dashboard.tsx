import { useEffect, useState } from "react";
import {
  House,
  OctagonAlert,
  LogOut,
  Search,
  X,
  Square,
  SquareCheck,
  Star,
  SquareMinus,
  Trash2,
  ArchiveRestore,
} from "lucide-react";
// import { EmailProps } from "../../interfaces/EmailProps";
import { useMail } from "../../context/MailContext";
import type { Mail } from "../../context/MailContext";
import MailContent from "./MailContent";

const typeOfTab = {
  Mail: "mail",
  Suivi: "suivi",
  Spam: "spam",
  Corbeille: "corbeille",
};

const fieldMap = {
  read: "read",
  saved: "saved",
  archived: "archived",
  deleted: "deleted",
  spam: "spam",
};

const Dashboard = () => {
  const { state, dispatch } = useMail();
  const [emails, setEmails] = useState<Mail[]>([]);
  const [searchText, setSearchText] = useState("");
  const [activeTab, setActiveTab] = useState<string>(typeOfTab.Mail);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(`${import.meta.env.VITE_API_URL}contact`, {
          method: "GET",
          headers: {
            Accept: "application/json",
            "Content-Type": "application/json",
          },
        });
        const data = await response.json();

        if (data) {
          let newData;
          switch (activeTab) {
            case "suivi":
              newData = data.filter((mail: Mail) => mail.saved === true);
              setEmails(newData);
              return;
            case "spam":
              newData = data.filter((mail: Mail) => mail.spam === true);
              setEmails(newData);
              return;
            case "corbeille":
              newData = data.filter((mail: Mail) => mail.deleted === true);
              setEmails(newData);
              return;
            default:
              newData = data.filter(
                (mail: Mail) => mail.deleted != true && mail.spam != true
              );
              setEmails(newData);
              return;
          }
        }
      } catch (error) {
        console.error(error);
      }
    };

    fetchData();
  }, [state, activeTab]);

  const toogleCheck = (action: string, mail: Mail) => {
    if (action === "remove") {
      dispatch({
        type: "REMOVE_MAIL_PENDING",
        payload: mail,
      });
    } else {
      dispatch({
        type: "ADD_MAIL_PENDING",
        payload: { ...mail, pending: true },
      });
    }
  };

  const emailAction = async (action: string) => {
    const emailData: Mail[] = [];

    state.mails.forEach((mail) => {
      const { pending, ...email } = mail;
      emailData.push(email);
    });

    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL}contact/updateManyContact`,
        {
          method: "PUT",
          headers: {
            Accept: "application/json",
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ data: emailData, action: action }),
        }
      );
      const data = await response.json();

      if (data) {
        const newData = data.filter(
          (mail: Mail) => mail.deleted != true && mail.spam != true && mail.archived != true
        );
        setEmails(newData);
      }
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <main className="flex min-h-screen">
      <aside className="w-[15%] bg-[#2B2364] flex flex-col justify-around items-center text-white">
        <ul className="w-full">
          <li
            className="flex justify-start items-center my-4 pl-5 py-4 hover:bg-[#BF3DB5] hover:cursor-pointer"
            onClick={() => setActiveTab(typeOfTab.Mail)}
          >
            <House
              size={30}
              color="#ffffff"
              strokeWidth={2.25}
              className="mr-2"
            />
            Boîte de reception
          </li>
          <li
            className="flex justify-start items-center my-4 pl-5 py-4 hover:bg-[#BF3DB5] hover:cursor-pointer"
            onClick={() => setActiveTab(typeOfTab.Suivi)}
          >
            <Star
              size={30}
              color="#ffffff"
              strokeWidth={2.25}
              className="mr-2"
            />
            Messages suivis
          </li>
          <li
            className="flex justify-start items-center my-4 pl-5 py-4 hover:bg-[#BF3DB5] hover:cursor-pointer"
            onClick={() => setActiveTab(typeOfTab.Spam)}
          >
            <OctagonAlert
              size={30}
              color="#ffffff"
              strokeWidth={2.25}
              className="mr-2"
            />
            Spam
          </li>
          <li
            className="flex justify-start items-center my-4 pl-5 py-4 hover:bg-[#BF3DB5] hover:cursor-pointer"
            onClick={() => setActiveTab(typeOfTab.Corbeille)}
          >
            <Trash2
              size={30}
              color="#ffffff"
              strokeWidth={2.25}
              className="mr-2"
            />
            Corbeille
          </li>
        </ul>
      </aside>
      <section className="w-[85%] flex flex-col">
        {/* <Search
          size={24}
          strokeWidth={2.25}
          color="#999494"
          className="absolute top-[1.5rem] left-[18%]"
        />*/}
        <input
          placeholder="Email"
          type="text"
          onChange={(e) => setSearchText(e.target.value)}
          value={searchText}
          className="w-[95%] h-[2.5rem] border-1 border-gray-300 rounded-xl mt-4 text-black pl-10 py-2"
        />
        {/*
        <X
          size={28}
          color="#999494"
          strokeWidth={2.25}
          className="absolute top-[1.5rem] right-[3%] cursor-pointer"
        /> */}
        <MailContent
          emails={emails}
          toogleCheck={toogleCheck}
          emailAction={emailAction}
        />
      </section>
    </main>
  );
};

export default Dashboard;
