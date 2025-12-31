import { useState } from "react";

import "./kanbanApp.css";

export default function KanbanApp () {
    const [cols, setCols] = useState({
        todo: [{id: "a", title: "Learn React"}, {id: "b", title: "Make UI"}],
        doing: [{id: "c", title: "Build board"}],
        done: [{id: "d", title: "Idea"}],
    });


  const onDragStart = (e, colId, cardId) => {
    e.dataTransfer.setData("text/plain", JSON.stringify({ colId, cardId }));
  };

  const onDrop = (e, toColId) => {
    e.preventDefault();
    try {
      const { colId: fromColId, cardId } = JSON.parse(e.dataTransfer.getData("text/plain"));
      if (!fromColId || !cardId || fromColId === toColId) return;
      setCols(prev => {
        const from = [...prev[fromColId]];
        const to = [...prev[toColId]];
        const idx = from.findIndex(c => c.id === cardId);
        if (idx === -1) return prev;
        const [card] = from.splice(idx, 1);
        to.push(card);
        return { ...prev, [fromColId]: from, [toColId]: to };
      });
    } catch { /* ignore */ }
  };

  const onDragOver = (e) => e.preventDefault();

  return (
    <div className="simple-app">
        <h2 className="title">Simplest Kanban</h2>
        <div className="board">
        {["todo", "doing", "done"].map((id)=>(
            <div
            key={id}
            className="col"
            onDrop={(e)=>onDrop(e, id)}
            onDragOver={onDragOver}
            >
                <div className="col-title">
                    {id==="todo"?"To Do" : id==="doing"?"Doing" : "Done"}
                </div>
                <div className="cards">
                    {cols[id].map((card)=>(
                        <div
                        key={card.id}
                        className="card"
                        draggable
                        onDragStart={(e)=>onDragStart(e, id, card.id)}
                        >
                            {card.title}
                        </div>
                    ))}
                </div>
            </div>
        ))}
        </div>
        <p className="note">Drag a card to move it. (No other feature - minimal.)</p>
    </div>
  );
}

