import React, { useState, useEffect } from "react";
import api from "../api";
import { VerticalGraph } from "./VerticalGraph";

const Holdings = () => {
  const [allHoldings, setAllHoldings] = useState([]);

  useEffect(() => {
    // 1. Initial REST API load
    api
      .get("/allHoldings")
      .then((res) => {
        setAllHoldings(res.data);
      })
      .catch((error) => {
        console.error("Failed to load holdings:", error);
      });

    // 2. Connect to real-time WebSockets
    const getWsUrl = () => {
      if (process.env.REACT_APP_API_URL) {
        return process.env.REACT_APP_API_URL.replace(/^http/, "ws");
      }
      if (typeof window !== "undefined" && window.location.hostname.includes("onrender.com")) {
        const backendHost = window.location.hostname.replace("dashboard", "backend");
        return `wss://${backendHost}`;
      }
      return "ws://localhost:3002";
    };

    const ws = new WebSocket(getWsUrl());
    ws.onmessage = (event) => {
      try {
        const liveTicks = JSON.parse(event.data);
        setAllHoldings((prevHoldings) =>
          prevHoldings.map((stock) => {
            const liveTick = liveTicks.find((t) => t.name === stock.name);
            if (liveTick) {
              return {
                ...stock,
                price: liveTick.price,
                net: liveTick.net,
                day: liveTick.day,
                isLoss: liveTick.isDown,
              };
            }
            return stock;
          })
        );
      } catch (err) {
        console.error("Error parsing WebSocket holding tick:", err);
      }
    };

    ws.onerror = (err) => {
      console.warn("Holdings WebSocket error (server offline?):", err);
    };

    return () => ws.close();
  }, []);

  const labels = allHoldings.map((subArray) => subArray["name"]);

  const data = {
    labels,
    datasets: [
      {
        label: "Stock Price",
        data: allHoldings.map((stock) => stock.price),
        backgroundColor: "rgba(255, 99, 132, 0.5)",
      },
    ],
  };

  // Calculate dynamic portfolio aggregates
  const totalInvestment = allHoldings.reduce((sum, stock) => sum + stock.avg * stock.qty, 0);
  const currentValue = allHoldings.reduce((sum, stock) => sum + stock.price * stock.qty, 0);
  const totalPnL = currentValue - totalInvestment;
  const pnlPercent = totalInvestment > 0 ? (totalPnL / totalInvestment) * 100 : 0;
  const isTotalProfit = totalPnL >= 0;

  return (
    <>
      <h3 className="title">Holdings ({allHoldings.length})</h3>

      <div className="order-table">
        <table>
          <thead>
            <tr>
              <th>Instrument</th>
              <th>Qty.</th>
              <th>Avg. cost</th>
              <th>LTP</th>
              <th>Cur. val</th>
              <th>P&L</th>
              <th>Net chg.</th>
              <th>Day chg.</th>
            </tr>
          </thead>
          <tbody>
            {allHoldings.map((stock, index) => {
              const curValue = stock.price * stock.qty;
              const isProfit = curValue - stock.avg * stock.qty >= 0.0;
              const profClass = isProfit ? "profit" : "loss";
              const dayClass = stock.isLoss ? "loss" : "profit";

              return (
                <tr key={index}>
                  <td>{stock.name}</td>
                  <td>{stock.qty}</td>
                  <td>{stock.avg.toFixed(2)}</td>
                  <td>{stock.price.toFixed(2)}</td>
                  <td>{curValue.toFixed(2)}</td>
                  <td className={profClass}>
                    {(curValue - stock.avg * stock.qty).toFixed(2)}
                  </td>
                  <td className={profClass}>{stock.net}</td>
                  <td className={dayClass}>{stock.day}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="row">
        <div className="col">
          <h5>
            {totalInvestment.toLocaleString("en-IN", {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2,
            })}
          </h5>
          <p>Total investment</p>
        </div>
        <div className="col">
          <h5>
            {currentValue.toLocaleString("en-IN", {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2,
            })}
          </h5>
          <p>Current value</p>
        </div>
        <div className="col">
          <h5 className={isTotalProfit ? "profit" : "loss"}>
            {totalPnL.toLocaleString("en-IN", {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2,
            })} ({totalPnL >= 0 ? "+" : ""}{pnlPercent.toFixed(2)}%)
          </h5>
          <p>P&L</p>
        </div>
      </div>
      <VerticalGraph data={data} />
    </>
  );
};

export default Holdings;
