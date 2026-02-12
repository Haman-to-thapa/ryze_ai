export const callGroq = async (prompt: string) => {
  // Temporary fake response for testing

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
