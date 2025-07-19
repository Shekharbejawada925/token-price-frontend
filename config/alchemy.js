const { Alchemy, Network } = require('alchemy-sdk');

const getAlchemyInstance = (network) => {
  const settings = {
    apiKey: process.env.ALCHEMY_API_KEY,
    network:
      network === 'ethereum' ? Network.ETH_MAINNET : Network.MATIC_MAINNET,
  };

  return new Alchemy(settings);
};

module.exports = getAlchemyInstance;
