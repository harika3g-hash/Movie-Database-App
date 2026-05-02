import styled from 'styled-components'

export const LeaderboardContainer = styled.div`
  width: 90%;
  @media screen and (min-width: 768px) {
    max-width: 1100px;
  }
`

export const LoadingViewContainer = styled.div`
  display: flex;
  justify-content: center;
  margin-top: 200px;
`

export const ErrorMessage = styled.p`
  font-family: 'Roboto';
  font-size: 32px;
  color: #ffffff;
  margin: 0px;
  margin-top: 100px;
  text-align: center;
`
export const MainContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  background-color: black;
  min-height: 100vh;
  background-size: cover;
  padding-bottom: 50px;
`

export const Title = styled.h1`
  text-align: center;
  color: #f8fafc;
  font-family: 'Roboto';
  font-weight: 500;
  font-size: 36px;
  margin: 0px;
  margin-top: 30px;
  @media screen and (min-width: 768px) {
    font-size: 46px;
  }
`

export const Description = styled.p`
  text-align: center;
  color: #e2e8f0;
  font-family: 'Roboto';
  font-size: 16px;
  margin-bottom: 40px;
  @media screen and (min-width: 768px) {
    font-size: 20px;
  }
`
