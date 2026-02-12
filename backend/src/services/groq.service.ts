export const callGroq = async (prompt: string) => {

  // Generator detection
  if (prompt.includes("structured UI plan")) {
    return `
<>
  <Navbar />
  <Card title="Revenue" />
</>
`;
  }

  // Explainer detection
  if (prompt.includes("explanation agent")) {
    return `
I created a dashboard layout structure.

The Navbar component is used to provide top-level navigation.

The Card component is used to display revenue information in a structured format.

The title prop was set to "Revenue" to clearly label the card content.
`;
  }

  // Planner fallback
  return `
{
  "layout": "dashboard",
  "components": [
    { "id": "navbar-1", "type": "Navbar" },
    { "id": "card-1", "type": "Card", "props": { "title": "Revenue" } }
  ]
}
`;
};
