const sleep = (ms) => new Promise((res) => setTimeout(res, ms));

export async function quickSort(array, setArray, speed) {
  async function partition(arr, low, high) {
    let pivot = arr[high];
    let i = low - 1;
    for (let j = low; j < high; j++) {
      if (arr[j] < pivot) {
        i++;
        [arr[i], arr[j]] = [arr[j], arr[i]];
        setArray([...arr]);
        await sleep(speed);
      }
    }
    [arr[i + 1], arr[high]] = [arr[high], arr[i + 1]];
    setArray([...arr]);
    await sleep(speed);
    return i + 1;
  }

  async function quickSortRecursive(arr, low, high) {
    if (low < high) {
      let pi = await partition(arr, low, high);
      await quickSortRecursive(arr, low, pi - 1);
      await quickSortRecursive(arr, pi + 1, high);
    }
  }

  let arr = [...array];
  await quickSortRecursive(arr, 0, arr.length - 1);
}
