import fs from "fs/promises";

import {
  mostWorkedTask,
  top3TasksPercentage,
  top3Employees,
  userWithMostDistinctTasks,
  groupById,
  getTotalMinutes
} from "./taskService.js";

const getData = async () => {
  try {
    const data = await JSON.parse(await fs.readFile("./data.json", "utf-8"));
    return data;
  } catch (erro) {
    console.error("Erro:", erro);
    return null;
  }
};

const outputJson = async () => {
  const data = await getData();
  let newData = [];
  let ignoredRecords = 0;

  data.forEach((element) => {
    if (element.minutes <= 0) {
      ignoredRecords++;
      return;
    }
    newData.push(element);
  });

  const groupedTasks = groupById(newData);

  return {
    totalMinutesGeral: getTotalMinutes(newData),
    tasks: groupedTasks,
    mostWorkedTask: mostWorkedTask(groupedTasks),
    top3TasksPercentage: top3TasksPercentage(groupedTasks),
    top3Employees: top3Employees(newData),
    userWithMostDistinctTasks: userWithMostDistinctTasks(newData),
    ignoredRecords,
  };
};

const gerarArquivo = async () => {
  const data = await outputJson();

  try {
    const jsonString = JSON.stringify(data, null, 2);

    await fs.writeFile("./result.json", jsonString, "utf-8");

    console.log("Arquivo result.json gerado com sucesso!");
  } catch (erro) {
    console.error("Erro ao gerar o arquivo:", erro);
  }
};

gerarArquivo();
