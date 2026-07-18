import React, { createContext, useContext, useState } from "react";

const RangerContext = createContext();

export const useRanger = () => {
  const context = useContext(RangerContext);
  if (!context) {
    throw new Error("useRanger must be used within a RangerProvider");
  }
  return context;
};

export const RangerProvider = ({ children }) => {
  const [activeScreen, setActiveScreen] = useState("landing"); // landing, dashboard, world_map, customize, trash_game
  const [rangerName, setRangerName] = useState("Ranger Alex");
  const [xp, setXp] = useState(850);
  const [coins, setCoins] = useState(320);
  const [level, setLevel] = useState(7);
  const [energy, setEnergy] = useState(4);
  const maxEnergy = 5;

  const [activeMission, setActiveMission] = useState({
    id: "forest_cleanup",
    name: "Forest Cleanup",
    progress: 60,
    difficulty: "Easy",
  });

  const [inventory, setInventory] = useState({
    hats: [
      {
        id: "ranger_cap",
        name: "Ranger Cap",
        color: "#15803d",
        owned: true,
        cost: 0,
      },
      {
        id: "safari_hat",
        name: "Safari Helmet",
        color: "#d97706",
        owned: false,
        cost: 80,
      },
      {
        id: "straw_hat",
        name: "Straw Hat",
        color: "#ca8a04",
        owned: false,
        cost: 50,
      },
      {
        id: "royal_crown",
        name: "Explorer Crown",
        color: "#eab308",
        owned: false,
        cost: 250,
      },
    ],
    outfits: [
      {
        id: "ranger_uniform",
        name: "Ranger Uniform",
        color: "#16a34a",
        owned: true,
        cost: 0,
      },
      {
        id: "explorer_coat",
        name: "Explorer Coat",
        color: "#854d0e",
        owned: false,
        cost: 120,
      },
      {
        id: "dino_outfit",
        name: "Dino Onesie",
        color: "#22c55e",
        owned: false,
        cost: 200,
      },
      {
        id: "robo_suit",
        name: "Robo Suit",
        color: "#64748b",
        owned: false,
        cost: 300,
      },
    ],
    backpacks: [
      {
        id: "satchel",
        name: "Hiking Satchel",
        color: "#b45309",
        owned: true,
        cost: 0,
      },
      {
        id: "leaf_pack",
        name: "Leaf Sack",
        color: "#4ade80",
        owned: false,
        cost: 60,
      },
      {
        id: "water_tank",
        name: "Water Tank",
        color: "#38bdf8",
        owned: false,
        cost: 110,
      },
      {
        id: "jetpack",
        name: "Futuristic Jetpack",
        color: "#ec4899",
        owned: false,
        cost: 400,
      },
    ],
  });

  const [equipped, setEquipped] = useState({
    hat: "ranger_cap",
    outfit: "ranger_uniform",
    backpack: "satchel",
  });

  const [completedMissions, setCompletedMissions] = useState([]);

  // Actions
  const addXP = (amount) => {
    setXp((prevXp) => {
      const nextXp = prevXp + amount;
      const xpNeeded = level * 100 + 500; // e.g. Level 7 needs 1200 XP
      if (nextXp >= xpNeeded) {
        setLevel((prevLevel) => prevLevel + 1);
        return nextXp - xpNeeded;
      }
      return nextXp;
    });
  };

  const addCoins = (amount) => {
    setCoins((prev) => prev + amount);
  };

  const deductCoins = (amount) => {
    if (coins >= amount) {
      setCoins((prev) => prev - amount);
      return true;
    }
    return false;
  };

  const addEnergy = () => {
    if (energy < maxEnergy && coins >= 10) {
      setCoins((c) => c - 10);
      setEnergy((prev) => Math.min(maxEnergy, prev + 1));
      return true;
    }
    return false;
  };

  const useEnergy = (amount = 1) => {
    setEnergy((prev) => Math.max(0, prev - amount));
  };

  const buyItem = (category, itemId, cost) => {
    if (coins >= cost) {
      setCoins((prev) => prev - cost);
      setInventory((prev) => ({
        ...prev,
        [category]: prev[category].map((item) =>
          item.id === itemId ? { ...item, owned: true } : item,
        ),
      }));
      setEquipped((prev) => ({
        ...prev,
        [category.replace(/s$/, "")]: itemId,
      }));
      return true;
    }
    return false;
  };

  const equipItem = (category, itemId) => {
    const list = inventory[category];
    const item = list.find((i) => i.id === itemId);
    if (item && item.owned) {
      setEquipped((prev) => ({
        ...prev,
        [category.replace(/s$/, "")]: itemId,
      }));
    }
  };

  const value = {
    activeScreen,
    setActiveScreen,
    rangerName,
    setRangerName,
    xp,
    level,
    coins,
    energy,
    maxEnergy,
    xpNeeded: level * 100 + 500,
    inventory,
    equipped,
    activeMission,
    setActiveMission,
    completedMissions,
    setCompletedMissions,
    addXP,
    addCoins,
    deductCoins,
    addEnergy,
    useEnergy,
    buyItem,
    equipItem,
  };

  return (
    <RangerContext.Provider value={value}>{children}</RangerContext.Provider>
  );
};
