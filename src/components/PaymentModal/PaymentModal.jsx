import React, { useState, useEffect } from "react";
import { FaMoneyBillWave, FaTimes } from "react-icons/fa";

const PaymentModal = ({ isOpen, onClose, onSave, supplier }) => {
  const [amount, setAmount] = useState(0);
  const [note, setNote] = useState("");

  useEffect(() => {
    if (isOpen) {
      setAmount(0);
      setNote("");
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSubmit = () => {
    if (amount <= 0) return alert("Số tiền phải lớn hơn 0");
    onSave({
      supplierId: supplier.id,
      amount: Number(amount),
      note: note,
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="bg-white rounded-xl shadow-xl w-full max-w-md overflow-hidden">
        <div className="px-6 py-4 border-b flex justify-between items-center bg-gray-50">
          <h3 className="font-bold text-lg text-gray-800">Lập Phiếu Chi</h3>
          <button onClick={onClose}>
            <FaTimes />
          </button>
        </div>
        <div className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">
              Số tiền chi (VNĐ)
            </label>
            <input
              type="number"
              className="w-full border p-2 rounded text-lg font-bold text-red-600"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="0"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Ghi chú</label>
            <textarea
              className="w-full border p-2 rounded h-20 resize-none"
              value={note}
              onChange={(e) => setNote(e.target.value)}
            />
          </div>
        </div>
        <div className="px-6 py-4 bg-gray-50 flex justify-end gap-2">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-gray-200 rounded text-gray-700 font-medium"
          >
            Hủy
          </button>
          <button
            onClick={handleSubmit}
            className="px-4 py-2 bg-blue-600 rounded text-white font-bold"
          >
            Lưu Phiếu
          </button>
        </div>
      </div>
    </div>
  );
};

export default PaymentModal;
