const sleep = (ms) => new Promise((res) => setTimeout(res, ms));

export async function insertionSort(array, setArray, speed) {
  let arr = [...array];
  for (let i = 1; i < arr.length; i++) {
    let key = arr[i];
    let j = i - 1;
    while (j >= 0 && arr[j] > key) {
      arr[j + 1] = arr[j];
      j--;
      setArray([...arr]);
      await sleep(speed);
    }
    arr[j + 1] = key;
    setArray([...arr]);
    await sleep(speed);
  }
}
