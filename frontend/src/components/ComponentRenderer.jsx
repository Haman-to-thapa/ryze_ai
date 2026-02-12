import Navbar from "./Navbar";
import Card from "./Card";
import Modal from "./Modal";
import Button from "./Button";
import Input from "./Input";
import Table from "./Table";
import Sidebar from "./Sidebar";
import Chart from "./Chart";

const componentMap = {
  Navbar,
  Card,
  Modal,
  Button,
  Input,
  Table,
  Sidebar,
  Chart
};

export default function ComponentRenderer({ plan }) {

  if (!plan) return null;

  return (
    <div>
      {plan.components.map((comp) => {
        const Component = componentMap[comp.type];

        if (!Component) return null;

        return (
          <Component
            key={comp.id}
            {...comp.props}
          />
        );
      })}
    </div>
  );
}
