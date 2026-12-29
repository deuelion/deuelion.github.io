export const PARTISION = (INPUT,CALLBACK) => {
  if (typeof INPUT !== 'number' || !Number.isFinite(input)) {
    console.error("Input must be a valid number.");
    CALLBACK('');
    return;
  };
  const formatted = INPUT.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  if (typeof CALLBACK === 'function') {
    CALLBACK(formatted);
  };
};