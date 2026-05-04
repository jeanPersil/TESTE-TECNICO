export const mostWorkedTask = (tasks) => {
  return tasks.reduce((maior, atual) =>
    atual.totalMinutes > maior.totalMinutes ? atual : maior,
  );
};

export const getTotalMinutes = (tasks) => {
  return tasks.reduce((total, task) => total + task.minutes, 0);
};

export const top3TasksPercentage = (tasks) => {
  const top3 = tasks
    .sort((a, b) => {
      const percA = parseFloat(a.percentage);
      const percB = parseFloat(b.percentage);
      return percB - percA;
    })
    .slice(0, 3);

  return top3;
};

export const top3Employees = (tasks) => {
  const resumo = {};

  tasks.forEach((task) => {
    if (!resumo[task.userId]) {
      resumo[task.userId] = {
        userId: task.userId,
        userName: task.userName,
        totalMinutes: 0,
      };
    }

    resumo[task.userId].totalMinutes += task.minutes;
  });

  const top3 = Object.values(resumo)
    .sort((a, b) => {
      if (b.totalMinutes !== a.totalMinutes) {
        return b.totalMinutes - a.totalMinutes;
      }
      return a.userId - b.userId;
    })
    .slice(0, 3);

  return top3;
};

export const userWithMostDistinctTasks = (tasks) => {
  const resumo = {};

  tasks.forEach((task) => {
    if (!resumo[task.userId]) {
      resumo[task.userId] = {
        userId: task.userId,
        userName: task.userName,
        taskIds: new Set(),
      };
    }

    resumo[task.userId].taskIds.add(task.taskId);
  });

  const users = Object.values(resumo).map((user) => ({
    userId: user.userId,
    userName: user.userName,
    distinctTasks: user.taskIds.size,
    taskIds: Array.from(user.taskIds).sort((a, b) => a - b),
  }));

  if (users.length === 0) return null;

  users.sort((a, b) => {
    if (b.distinctTasks !== a.distinctTasks) {
      return b.distinctTasks - a.distinctTasks;
    }
    return a.userId - b.userId;
  });

  return users[0];
};

export const groupById = (tasks) => {
  const resumo = {};

  tasks.forEach((task) => {
    if (!resumo[task.taskId]) {
      resumo[task.taskId] = {
        taskId: task.taskId,
        taskName: task.taskName,
        totalMinutes: 0,
      };
    }
    resumo[task.taskId].totalMinutes += task.minutes;
  });

  const result = Object.values(resumo);

  result.sort((a, b) => {
    if (b.totalMinutes !== a.totalMinutes) {
      return b.totalMinutes - a.totalMinutes;
    }
    return a.taskId - b.taskId;
  });

  const totalGeral = result.reduce((sum, task) => sum + task.totalMinutes, 0);

  const comPercentual = result.map((task) => ({
    ...task,
    percentage: `${((task.totalMinutes / totalGeral) * 100).toFixed(2)}%`,
  }));

  return comPercentual;
};