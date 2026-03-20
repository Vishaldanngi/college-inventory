import { useEffect, useState } from "react";

interface Item {
  id: number;
  name: string;
  category: string;
  quantity: number;
  condition: string;
  description: string;
}

type Props = {
  open: boolean;
  item: Item | null;
  onClose: () => void;
  onSave: (updatedItem: Item) => void;
};

export default function EditInventoryModal({
  open,
  item,
  onClose,
  onSave,
}: Props) {
  const [form, setForm] = useState<Item | null>(item);

  useEffect(() => {
    setForm(item);
  }, [item]);

  if (!open || !form) return null;

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) =>
      prev ? { ...prev, [name]: value } : prev
    );
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-96 shadow-lg">
        <h2 className="text-xl font-semibold mb-4">Edit Inventory</h2>

        <input
          name="name"
          value={form.name}
          onChange={handleChange}
          className="w-full border p-2 mb-2 rounded"
          placeholder="Name"
        />

        <input
          name="category"
          value={form.category}
          onChange={handleChange}
          className="w-full border p-2 mb-2 rounded"
          placeholder="Category"
        />

        <input
          name="quantity"
          type="number"
          value={form.quantity}
          onChange={handleChange}
          className="w-full border p-2 mb-2 rounded"
          placeholder="Quantity"
        />

        <input
          name="condition"
          value={form.condition}
          onChange={handleChange}
          className="w-full border p-2 mb-2 rounded"
          placeholder="Condition"
        />

        <textarea
          name="description"
          value={form.description}
          onChange={handleChange}
          className="w-full border p-2 mb-4 rounded"
          placeholder="Description"
        />

        <div className="flex justify-end gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 border rounded hover:bg-gray-100"
          >
            Cancel
          </button>
          <button
            onClick={() =>
              onSave({
                ...form,
                quantity: Number(form.quantity),
              })
            }
            className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
}
