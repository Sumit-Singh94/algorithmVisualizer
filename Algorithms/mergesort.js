const sleep = (ms) => new Promise((res) => setTimeout(res, ms));

export async function mergeSort(array, setArray, speed) {
  async function merge(arr, start, mid, end) {
    let left = arr.slice(start, mid);
    let right = arr.slice(mid, end);
    let i = 0, j = 0, k = start;
    while (i < left.length && j < right.length) {
      arr[k++] = left[i] < right[j] ? left[i++] : right[j++];
      setArray([...arr]);
      await sleep(speed);
    }
    while (i < left.length) arr[k++] = left[i++];
    while (j < right.length) arr[k++] = right[j++];
    setArray([...arr]);
  }

  async function divide(arr, start, end) {
    if (end - start <= 1) return;
    let mid = Math.floor((start + end) / 2);
    await divide(arr, start, mid);
    await divide(arr, mid, end);
    await merge(arr, start, mid, end);
  }

  let arr = [...array];
  await divide(arr, 0, arr.length);
}
