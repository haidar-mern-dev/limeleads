import { Link } from "react-router-dom";

import Table from "../../molecules/Table";
import Icons from "../../../assets/icons";

export default function Suppression() {
  const headers = [
    "ID",
    "Filename",
    "No. of valid values uploaded",
    "No. of contacts suppressed",
    "Last synced at",
  ];
  const data = [];

  return (
    <div className="w-full ">
      <Table headers={headers} data={data} length={1} />
    </div>
  );
}
