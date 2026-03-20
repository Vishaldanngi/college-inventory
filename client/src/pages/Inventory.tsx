import { useEffect, useState } from "react";
import { api } from "../api/api";
import ConfirmDeleteModal from "../components/ConfirmModal";
import EditInventoryModal from "../components/EditInventoryModal";

interface Item {
  id: number;
  name: string;
  category: string;
  quantity: number;
  condition: string;
  description: string;
}

interface User {
  id: number;
  name: string;
  role: string;
}

export default function Inventory() {
  const [items, setItems] = useState<Item[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);

  const [selectedItem, setSelectedItem] = useState<Item | null>(null);
  const [editingItem, setEditingItem] = useState<Item | null>(null);

  const user: User = JSON.parse(localStorage.getItem("user") || "{}");
  const isAdmin = user.role === "admin";

  // Fetch inventory
  const fetchItems = () => {
    setLoading(true);
    setError("");

    api
      .get("/items")
      .then((res) => setItems(res.data))
      .catch(() => setError("Failed to fetch items"))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchItems();
  }, []);

  // DELETE HANDLERS
  const openDeleteModal = (item: Item) => {
    setSelectedItem(item);
    setShowDeleteModal(true);
  };

  const confirmDelete = async () => {
    if (!selectedItem) return;

    try {
      await api.delete(`/items/${selectedItem.id}`);
      setItems((prev) =>
        prev.filter((item) => item.id !== selectedItem.id)
      );
    } catch {
      alert("Failed to delete item");
    } finally {
      setShowDeleteModal(false);
      setSelectedItem(null);
    }
  };

  // EDIT HANDLERS
  const openEditModal = (item: Item) => {
    setEditingItem(item);
    setShowEditModal(true);
  };

  const saveEditedItem = async (updatedItem: Item) => {
    try {
      await api.put(`/items/${updatedItem.id}`, updatedItem);

      setItems((prev) =>
        prev.map((item) =>
          item.id === updatedItem.id ? updatedItem : item
        )
      );
    } catch (err: any) {
      console.error("Failed to update item:", err.response?.data || err.message);
      alert("Failed to update item");
    } finally {
      setShowEditModal(false);
      setEditingItem(null);
    }
  };

  if (loading)
    return (
      <p className="text-center mt-8 text-gray-500 animate-pulse text-lg">
        Loading inventory...
      </p>
    );

  if (error)
    return (
      <p className="text-center mt-8 text-red-500 text-lg font-medium">
        {error}
      </p>
    );

  if (items.length === 0)
    return (
      <div className="max-w-md mx-auto mt-12 p-6 border rounded shadow text-center text-gray-500 bg-white">
        No items found in the inventory.
        <br />
        <span
          onClick={fetchItems}
          className="text-blue-500 underline cursor-pointer mt-2 inline-block"
        >
          Refresh Inventory
        </span>
      </div>
    );

  return (
    <div className="max-w-5xl ml-auto mr-10 p-4">
      <h1 className="text-3xl font-bold mb-6 text-center">Inventory</h1>

      <div className="flex justify-end mb-4">
        <button
          onClick={fetchItems}
          className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition"
        >
          Refresh Inventory
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {items.map((item) => (
          <div
            key={item.id}
            className="border rounded-lg p-4 shadow hover:shadow-lg transition bg-white"
          >
            <h2 className="text-xl font-semibold mb-1">{item.name}</h2>
            <p className="text-gray-600 mb-1">{item.category}</p>
            <p className="mb-1">
              Quantity: <span className="font-medium">{item.quantity}</span>
            </p>
            <p className="mb-1">Condition: {item.condition}</p>
            <p className="text-gray-500 text-sm">{item.description}</p>

            {isAdmin && (
              <div className="flex gap-2 mt-3">
                <button
                  onClick={() => openEditModal(item)}
                  className="px-3 py-1 bg-yellow-500 text-white rounded hover:bg-yellow-600"
                >
                  Edit
                </button>

                <button
                  onClick={() => openDeleteModal(item)}
                  className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600"
                >
                  Delete
                </button>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* DELETE MODAL */}
      <ConfirmDeleteModal
        isOpen={showDeleteModal}
        title="Confirm Deletion"
        message={`Are you sure you want to delete ${selectedItem?.name}?`}
        onConfirm={confirmDelete}
        onCancel={() => setShowDeleteModal(false)}
      />

      {/* EDIT MODAL */}
      <EditInventoryModal
        open={showEditModal}
        item={editingItem}
        onClose={() => setShowEditModal(false)}
        onSave={saveEditedItem}
      />
    </div>
  );
}
