import styled from "styled-components";

export const CardSyle = styled.div`
    width: 50%;
    height:  50%;
    display: flex;
    background-color: #ffffff9f;
    position: relative;
    margin: 20px auto;
    color: black;
    border-radius: 10px;
    white-space: pre-line;

    .card-content {
        width: max-content;
        margin: 10px;
        
        height: auto;
    }

    .card-image {
        width: 50%;
        height: auto;
        border-radius: 10px;
        margin: 10px;
    }

    .card-button {
        padding: 10px 20px;
        background-color: #75aec8bb;
        color: black;
        font-size: 18px;
        border: none;
        border-radius: 5px;
        cursor: pointer;
        margin: 10px;
    }

    .card-button:hover {
        background-color: #598ea6da;
    }

`   
