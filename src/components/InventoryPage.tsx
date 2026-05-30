import React, { useState } from 'react';
import './InventoryPage.css';

const INITIAL_INVENTORY = [
  { item: 'FR4 Laminate 1.6mm', type: 'Raw Material', stock: 1240, unit: 'sheets', threshold: 500, currentRate: 1100.00 },
  { item: 'Copper Foil 1oz', type: 'Raw Material', stock: 320, unit: 'rolls', threshold: 400, currentRate: 250.00 },
  { item: 'Solder Mask (Green)', type: 'Chemical', stock: 45, unit: 'liters', threshold: 50, currentRate: 1200.00 },
  { item: 'Etchant Solution', type: 'Chemical', stock: 210, unit: 'liters', threshold: 100, currentRate: 150.00 },
  { item: 'Drill Bits 0.2mm', type: 'Consumable', stock: 80, unit: 'pcs', threshold: 200, currentRate: 45.00 },
];

const INITIAL_LEDGERS: Record<string, any[]> = {
  'FR4 Laminate 1.6mm': [
    { date: '1-Apr-25', particulars: 'Opening Balance', vchType: '', vchNo: '1004', vendor: '-', purpose: 'System Init', inwards: { qty: 7.00, rate: 1100.00, value: 7700.00 }, outwards: null, closing: { qty: 7.00, rate: 1100.00, value: 7700.00 } },
    { date: '30-Sep-25', particulars: 'Stock Journal', vchType: 'Stock Journal', vchNo: '1053', vendor: '-', purpose: 'Consumed in WO-298', inwards: null, outwards: { qty: 2.00, rate: 1000.00, value: 2000.00 }, closing: { qty: 5.00, rate: 1000.00, value: 5000.00 } },
    { date: '28-Oct-25', particulars: 'Radhe Enterprises', vchType: 'PURCHASE PCB', vchNo: '348', vendor: 'GSTIN: 27AADCR1234, Loc: Pune', purpose: '-', inwards: { qty: 4.00, rate: 1000.00, value: 4000.00 }, outwards: null, closing: { qty: 9.00, rate: 1000.00, value: 9000.00 } },
    { date: '29-Oct-25', particulars: 'Stock Journal', vchType: 'Stock Journal', vchNo: '1121', vendor: '-', purpose: 'Consumed in WO-299', inwards: null, outwards: { qty: 6.00, rate: 1000.00, value: 6000.00 }, closing: { qty: 3.00, rate: 1000.00, value: 3000.00 } },
    { date: '4-Dec-25', particulars: 'Radhe Enterprises', vchType: 'PURCHASE PCB', vchNo: '406', vendor: 'GSTIN: 27AADCR1234, Loc: Pune', purpose: '-', inwards: { qty: 14.00, rate: 1000.00, value: 14000.00 }, outwards: null, closing: { qty: 17.00, rate: 1000.00, value: 17000.00 } },
    { date: '16-Jan-26', particulars: 'Radhe Enterprises', vchType: 'PURCHASE PCB', vchNo: '452', vendor: 'GSTIN: 27AADCR1234, Loc: Pune', purpose: '-', inwards: { qty: 2.00, rate: 1020.00, value: 2040.00 }, outwards: null, closing: { qty: 19.00, rate: 1003.33, value: 19060.00 } },
    { date: '8-Feb-26', particulars: 'Stock Journal', vchType: 'Stock Journal', vchNo: '1551', vendor: '-', purpose: 'Wastage Adjustment', inwards: { qty: 1.00, rate: 1000.00, value: 1000.00 }, outwards: null, closing: { qty: 20.00, rate: 1004.44, value: 20060.00 } },
    { date: '15-Feb-26', particulars: 'Stock Journal', vchType: 'Stock Journal', vchNo: '1574', vendor: '-', purpose: 'Consumed in WO-305', inwards: null, outwards: { qty: 1.00, rate: 1000.00, value: 1000.00 }, closing: { qty: 19.00, rate: 1005.00, value: 19060.00 } }
  ]
};

const InventoryPage: React.FC = () => {
  const [inventory, setInventory] = useState(INITIAL_INVENTORY);
  const [ledgers, setLedgers] = useState(INITIAL_LEDGERS);
  const [selectedItem, setSelectedItem] = useState<any>(null);
  const [isReceiveStockOpen, setIsReceiveStockOpen] = useState(false);
  const [isStockJournalOpen, setIsStockJournalOpen] = useState(false);
  const [isAddItemOpen, setIsAddItemOpen] = useState(false);

  const handleAddItemSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const itemName = formData.get('itemName') as string;
    const category = formData.get('category') as string;
    const unit = formData.get('unit') as string;
    const threshold = parseInt(formData.get('threshold') as string);
    
    if (!itemName || !category || !unit || isNaN(threshold)) {
      alert('Please fill out all item fields.');
      return;
    }
    if (inventory.find(i => i.item.toLowerCase() === itemName.toLowerCase())) {
      alert('This item already exists in the inventory master.');
      return;
    }

    setInventory([...inventory, {
      item: itemName,
      type: category,
      stock: 0,
      unit: unit,
      threshold: threshold,
      currentRate: 0
    }]);

    setLedgers({ ...ledgers, [itemName]: [] });
    setIsAddItemOpen(false);
  };

  const handleReceiveSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const itemName = formData.get('item') as string;
    const vendorName = formData.get('vendorName') as string;
    const vendorDetails = formData.get('vendorDetails') as string;
    const qty = parseFloat(formData.get('qty') as string);
    const rate = parseFloat(formData.get('rate') as string);
    const purpose = formData.get('purpose') as string;

    if (!itemName || isNaN(qty) || isNaN(rate)) {
      alert('Please fill out all required fields properly.');
      return;
    }

    const value = qty * rate;
    const itemLedger = ledgers[itemName] || [];
    const lastClosing = itemLedger.length > 0 ? itemLedger[itemLedger.length - 1].closing : { qty: 0, rate: rate, value: 0 };
    
    // Weighted Average Rate update logic
    const newClosingQty = lastClosing.qty + qty;
    const newClosingValue = lastClosing.value + value;
    const newClosingRate = newClosingQty > 0 ? newClosingValue / newClosingQty : 0;

    const newEntry = {
      date: new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: '2-digit' }),
      particulars: vendorName || 'Direct Purchase',
      vchType: 'Purchase Entry',
      vchNo: `PE-${Math.floor(Math.random() * 9000) + 1000}`,
      vendor: vendorDetails || '-',
      purpose: purpose || '-',
      inwards: { qty, rate, value },
      outwards: null,
      closing: { qty: newClosingQty, rate: newClosingRate, value: newClosingValue },
      rowHighlight: true
    };

    setLedgers({ ...ledgers, [itemName]: [...itemLedger, newEntry] });
    setInventory(inventory.map(inv => inv.item === itemName ? { ...inv, stock: inv.stock + qty, currentRate: newClosingRate } : inv));
    setIsReceiveStockOpen(false);
  };

  const handleIssueSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const itemName = formData.get('item') as string;
    const qty = parseFloat(formData.get('qty') as string);
    const vchNo = formData.get('vchNo') as string;
    const category = formData.get('category') as string;
    const refDetails = formData.get('refDetails') as string;

    if (!itemName || isNaN(qty) || !category) {
      alert('Please fill out all required fields properly.');
      return;
    }

    const itemObj = inventory.find(i => i.item === itemName);
    if (itemObj && qty > itemObj.stock) {
      alert(`Cannot issue ${qty}. Current stock is only ${itemObj.stock}.`);
      return;
    }

    const itemLedger = ledgers[itemName] || [];
    const lastClosing = itemLedger.length > 0 ? itemLedger[itemLedger.length - 1].closing : { qty: 0, rate: itemObj?.currentRate || 0, value: 0 };
    
    const rate = lastClosing.rate; // Deduct at last closing rate
    const value = qty * rate;
    const newClosingQty = lastClosing.qty - qty;
    const newClosingValue = lastClosing.value - value;

    const newEntry = {
      date: new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: '2-digit' }),
      particulars: 'Stock Journal',
      vchType: 'Stock Journal',
      vchNo: vchNo || `SJ-${Math.floor(Math.random() * 9000) + 1000}`,
      vendor: '-',
      purpose: `${category}${refDetails ? ' - ' + refDetails : ''}`,
      inwards: null,
      outwards: { qty, rate, value },
      closing: { qty: newClosingQty, rate: lastClosing.rate, value: newClosingValue }, // Rate stays identical on outward
      rowHighlight: true
    };

    setLedgers({ ...ledgers, [itemName]: [...itemLedger, newEntry] });
    setInventory(inventory.map(inv => inv.item === itemName ? { ...inv, stock: inv.stock - qty } : inv));
    setIsStockJournalOpen(false);
  };

  return (
    <div className="inv-page">
      <div className="inv-page__header">
        <h2 className="inv-page__title">
          {selectedItem ? `Item Ledger: ${selectedItem.item}` : 'Live Inventory Tracking'}
        </h2>
        {selectedItem ? (
          <button className="inv-btn-secondary" onClick={() => setSelectedItem(null)}>
            <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path></svg>
            Back to Inventory
          </button>
        ) : (
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', justifyContent: 'flex-end' }}>
            <button className="inv-btn-secondary" style={{ background: '#f8fafc' }} onClick={() => setIsAddItemOpen(true)}>➕ Add New Item Component</button>
            <button className="inv-btn-secondary" onClick={() => setIsStockJournalOpen(true)}>➖ Issue Stock (Journal)</button>
            <button className="inv-btn" onClick={() => setIsReceiveStockOpen(true)}>📦 Receive Stock</button>
          </div>
        )}
      </div>

      {selectedItem ? (
        <div className="card inv-ledger-table-container">
          <table className="ledger-table">
            <thead>
              <tr>
                <th rowSpan={2} style={{ minWidth: '80px' }}>Date</th>
                <th rowSpan={2} style={{ minWidth: '150px' }}>Particulars</th>
                <th rowSpan={2}>Vch Type</th>
                <th rowSpan={2}>Vch No.</th>
                <th rowSpan={2} style={{ minWidth: '160px', color: '#047857' }}>Vendor Details</th>
                <th colSpan={3} className="text-center bg-inwards">Inwards</th>
                <th colSpan={3} className="text-center bg-outwards">Outwards</th>
                <th colSpan={3} className="text-center bg-closing">Closing Balance</th>
              </tr>
              <tr>
                <th className="text-center bg-inwards">Quantity</th>
                <th className="text-center bg-inwards">Rate</th>
                <th className="text-center bg-inwards">Value</th>
                <th className="text-center bg-outwards">Quantity</th>
                <th className="text-center bg-outwards">Rate</th>
                <th className="text-center bg-outwards">Value</th>
                <th className="text-center bg-closing">Quantity</th>
                <th className="text-center bg-closing">Rate</th>
                <th className="text-center bg-closing">Value</th>
              </tr>
            </thead>
            <tbody>
              {(ledgers[selectedItem.item] || []).map((row, idx) => (
                <tr key={idx} className={row.rowHighlight ? 'row-highlight' : ''}>
                  <td>{row.date}</td>
                  <td><strong>{row.particulars}</strong></td>
                  <td>{row.vchType}</td>
                  <td>{row.vchNo}</td>
                  <td style={{ fontSize: '11.5px', color: '#047857' }}>{row.vendor}</td>
                  
                  {/* Inwards */}
                  <td className="text-right val-in">{row.inwards ? `${row.inwards.qty.toFixed(2)} KGS` : ''}</td>
                  <td className="text-right val-in">{row.inwards ? row.inwards.rate.toFixed(2) : ''}</td>
                  <td className="text-right val-in">{row.inwards ? row.inwards.value.toFixed(2) : ''}</td>
                  
                  {/* Outwards */}
                  <td className="text-right val-out">{row.outwards ? `${row.outwards.qty.toFixed(2)} KGS` : ''}</td>
                  <td className="text-right val-out">{row.outwards ? row.outwards.rate.toFixed(2) : ''}</td>
                  <td className="text-right val-out">{row.outwards ? row.outwards.value.toFixed(2) : ''}</td>
                  
                  {/* Closing */}
                  <td className="text-right val-close">{row.closing.qty.toFixed(2)} KGS</td>
                  <td className="text-right val-close">{row.closing.rate.toFixed(2)}</td>
                  <td className="text-right val-close"><strong>{row.closing.value.toFixed(2)}</strong></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="card inv-list">
          <table className="inv-table">
          <thead>
            <tr>
              <th>Item Name</th>
              <th>Category</th>
              <th>Current Stock</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {inventory.map((inv, idx) => (
              <tr key={idx} className="inv-table-row-clickable" onClick={() => setSelectedItem(inv)}>
                <td><strong>{inv.item}</strong></td>
                <td>{inv.type}</td>
                <td><span className="font-mono">{inv.stock.toLocaleString()}</span> {inv.unit}</td>
                <td>
                  {inv.stock < inv.threshold ? (
                    <span className="inv-alert">⚠️ Low Stock</span>
                  ) : (
                    <span className="inv-good">✅ Optimal</span>
                  )}
                </td>
                <td>
                  <button className="inv-action" onClick={(e) => {
                    e.stopPropagation();
                    alert(`Reorder triggered for ${inv.item}`);
                  }}>Reorder</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        </div>
      )}

      {/* Receive Stock Modal */}
      {isReceiveStockOpen && (
        <div className="inv-modal-overlay">
          <form className="inv-modal" onSubmit={handleReceiveSubmit}>
            <div className="inv-modal-header">
              <h3>Receiving New Stock (Purchase Entry)</h3>
              <button type="button" onClick={() => setIsReceiveStockOpen(false)}>✕</button>
            </div>
            <div className="inv-modal-body">
              <div className="form-group">
                <label>Select Item*</label>
                <select name="item" defaultValue="" required>
                  <option value="" disabled>-- Select Inventory Item --</option>
                  {inventory.map((item, idx) => (
                    <option key={idx} value={item.item}>{item.item}</option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <label>Vendor Name*</label>
                <input name="vendorName" type="text" placeholder="e.g., Radhe Enterprises" required />
              </div>
              <div className="form-group">
                <label>Vendor Details (GSTIN / Notes)</label>
                <input name="vendorDetails" type="text" placeholder="e.g., GSTIN: 27AADCR1234, Pune Branch" />
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Quantity</label>
                  <input name="qty" type="number" step="0.01" min="0" placeholder="0.00" required />
                </div>
                <div className="form-group">
                  <label>Rate (per unit)</label>
                  <input name="rate" type="number" step="0.01" min="0" placeholder="0.00" required />
                </div>
              </div>
              <div className="form-group">
                 <label>Purpose / Remarks</label>
                 <input name="purpose" type="text" placeholder="e.g. Regular Stock Refill" />
              </div>
            </div>
            <div className="inv-modal-footer">
              <button type="button" className="inv-btn-secondary" onClick={() => setIsReceiveStockOpen(false)}>Cancel</button>
              <button type="submit" className="inv-btn">💾 Save Entry</button>
            </div>
          </form>
        </div>
      )}

      {/* Issue Stock / Stock Journal Modal */}
      {isStockJournalOpen && (
        <div className="inv-modal-overlay">
          <form className="inv-modal" onSubmit={handleIssueSubmit}>
            <div className="inv-modal-header">
              <h3>Create Stock Journal (Outward / Issue)</h3>
              <button type="button" onClick={() => setIsStockJournalOpen(false)}>✕</button>
            </div>
            <div className="inv-modal-body">
              <div className="form-group">
                <label>Select Item TO ISSUE*</label>
                <select name="item" defaultValue="" required>
                  <option value="" disabled>-- Select Inventory Item --</option>
                  {inventory.map((item, idx) => (
                    <option key={idx} value={item.item}>{item.item} (Current Stock: {item.stock})</option>
                  ))}
                </select>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Quantity to Issue*</label>
                  <input name="qty" type="number" step="0.01" min="0" placeholder="0.00" required />
                </div>
                <div className="form-group">
                  <label>Current Asset Rate</label>
                  <input type="text" placeholder="Auto-fetched on Submission" disabled style={{ background: '#f8fafc', color: '#94a3b8' }} />
                </div>
              </div>
              <div className="form-group">
                <label>Voucher Number</label>
                <input name="vchNo" type="text" placeholder="e.g. SJ-1065" />
              </div>
              <div className="form-group">
                 <label>Usage Category*</label>
                 <select name="category" defaultValue="" required>
                    <option value="" disabled>-- Select Reason --</option>
                    <option value="Production Consumption">Production Consumption</option>
                    <option value="Wastage / Scrap">Wastage / Scrap Adjustment</option>
                    <option value="Internal Transfer">Internal Transfer</option>
                    <option value="R&D / Testing">R&D / Testing</option>
                 </select>
              </div>
              <div className="form-group">
                 <label>Reference Details / Work Order</label>
                 <input name="refDetails" type="text" placeholder="e.g. Consumed for WO-1422" />
              </div>
            </div>
            <div className="inv-modal-footer">
              <button type="button" className="inv-btn-secondary" onClick={() => setIsStockJournalOpen(false)}>Cancel</button>
              <button type="submit" className="inv-btn" style={{ background: '#dc2626' }}>➖ Deduct Stock</button>
            </div>
          </form>
        </div>
      )}

      {/* Add New Item Component Modal */}
      {isAddItemOpen && (
        <div className="inv-modal-overlay">
          <form className="inv-modal" onSubmit={handleAddItemSubmit}>
            <div className="inv-modal-header">
              <h3>Register New Inventory Item</h3>
              <button type="button" onClick={() => setIsAddItemOpen(false)}>✕</button>
            </div>
            <div className="inv-modal-body">
              <div className="form-group">
                <label>Item Name / Specification*</label>
                <input name="itemName" type="text" placeholder="e.g. Capacitor 10uF 50V" required />
              </div>
              <div className="form-group">
                <label>Category*</label>
                <select name="category" defaultValue="" required>
                  <option value="" disabled>-- Select Category --</option>
                  <option value="Raw Material">Raw Material</option>
                  <option value="Chemical">Chemical / Solvents</option>
                  <option value="Consumable">Consumable Parts</option>
                  <option value="Electronic Component">Electronic Component</option>
                  <option value="Hardware / Structural">Hardware / Structural</option>
                  <option value="Packaging">Packaging</option>
                </select>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Unit of Measure (UOM)*</label>
                  <input name="unit" type="text" placeholder="e.g. pcs, kgs, liters, reels" required />
                </div>
                <div className="form-group">
                  <label>Restock Threshold Level*</label>
                  <input name="threshold" type="number" min="0" placeholder="e.g. 500" required />
                </div>
              </div>
            </div>
            <div className="inv-modal-footer">
              <button type="button" className="inv-btn-secondary" onClick={() => setIsAddItemOpen(false)}>Cancel</button>
              <button type="submit" className="inv-btn" style={{ background: '#10b981' }}>➕ Add Item into System</button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
export default InventoryPage;
