import { useState } from "react";

import Layout from "../components/layout/Layout";
import TableToolbar from "../components/tables/TableToolbar";
import TableGrid from "../components/tables/TableGrid";
import AddTableModal from "../components/tables/AddTableModal";

import tablesData from "../data/tables";

export default function Tables() {

  const [tables, setTables] = useState(tablesData);

  const [open, setOpen] = useState(false);

  return (

    <Layout>

      <div className="mb-6">

        <h1 className="text-3xl font-bold">

          Restaurant Tables

        </h1>

        <p className="text-gray-500">

          Manage Restaurant Tables & QR Codes

        </p>

      </div>

      <TableToolbar
        onAdd={() => setOpen(true)}
      />

      <TableGrid tables={tables} />

      <AddTableModal
        open={open}
        onClose={() => setOpen(false)}
        setTables={setTables}
      />

    </Layout>

  );

}