export const getAsincAction = async ({
  startAction,
  stopAction,
  callback,
  request,
  callbackError
}: any) => {
  startAction();

  try {
    const { data, error } = await request();

    if (error) {
      throw new Error(error);
    }

    stopAction();

    callback(data);
  } catch (error) {
    stopAction();

    callbackError();
  }
};
